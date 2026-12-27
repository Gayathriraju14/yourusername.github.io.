"""Integration tests against an isolated temporary SQLite database."""
import copy, io, json, tempfile, threading, unittest, zipfile
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from http.server import ThreadingHTTPServer
import server

class EditorTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp=tempfile.TemporaryDirectory()
        cls.original_db=server.DB
        server.DB=Path(cls.temp.name)/"test.sqlite3"
        cls.http=ThreadingHTTPServer(("127.0.0.1",0),server.Handler)
        cls.base=f"http://127.0.0.1:{cls.http.server_port}"
        cls.thread=threading.Thread(target=cls.http.serve_forever,daemon=True);cls.thread.start()
    @classmethod
    def tearDownClass(cls):
        cls.http.shutdown();cls.http.server_close();cls.thread.join()
        server.DB=cls.original_db;cls.temp.cleanup()
    def get(self,path):
        with urlopen(self.base+path) as r:return r.read()
    def put(self,body,token=True,origin=True):
        headers={"Content-Type":"application/json"}
        if token:headers["X-Editor-CSRF"]=server.TOKEN
        if origin:headers["Origin"]=self.base
        req=Request(self.base+"/api/content",data=json.dumps(body).encode(),headers=headers,method="PUT")
        with urlopen(req) as r:return json.load(r)
    def test_full_workflow(self):
        record=json.loads(self.get("/api/content"))
        self.assertTrue(record["content"]["projects"])
        content=copy.deepcopy(record["content"])
        p=copy.deepcopy(content["projects"][0]);p["id"]="test-project";p["title"]='Test project <safe> "example"';p["repo_url"]="https://github.com/example/test"
        content["projects"].append(p)
        content["profile"]["about"]="Edited local text"
        payload={"content":content,"revision":record["revision"]}
        with self.assertRaises(HTTPError) as exc:self.put(payload,token=False)
        self.assertEqual(exc.exception.code,403)
        with self.assertRaises(HTTPError) as exc:self.put(payload,origin=False)
        self.assertEqual(exc.exception.code,403)
        saved=self.put(payload)
        self.assertEqual(saved["revision"],record["revision"]+1)
        self.assertEqual(server.get_data()["content"]["profile"]["about"],"Edited local text")
        with self.assertRaises(HTTPError) as exc:self.put(payload)
        self.assertEqual(exc.exception.code,409)
        invalid=copy.deepcopy(content);invalid["projects"][-1]["repo_url"]="javascript:alert(1)"
        with self.assertRaises(HTTPError) as exc:self.put({"content":invalid,"revision":saved["revision"]})
        self.assertEqual(exc.exception.code,400)
        self.assertIn(b"Test project", self.get("/preview/portfolio-data.js"))
        self.assertIn(b"portfolio-data.js",self.get("/preview/"))
        with zipfile.ZipFile(io.BytesIO(self.get("/api/export"))) as z:
            self.assertIn("index.html",z.namelist())
            self.assertIn(b"Technology stack",z.read("index.html"))
            self.assertIn("gayathri-character.png",z.namelist())
            self.assertNotIn("server.py",z.namelist())
            self.assertFalse(any("sqlite" in n or "admin" in n for n in z.namelist()))
            self.assertIn(b"Test project",z.read("portfolio-data.js"))
        self.assertIn(b"Edited local text",self.get("/api/backup"))
        self.assertIn(b"Portfolio editor",self.get("/admin/"))
        self.assertIn(b"Technology stack",self.get("/"))
        self.assertIn(b"Test project",self.get("/portfolio-data.js"))
        self.assertIn(b"data-tech-search",self.get("/interactive.js"))
        self.assertIn(b"Save changes",self.get("/admin.js"))
        with self.assertRaises(HTTPError):self.get("/data/portfolio.sqlite3")
        with self.assertRaises(HTTPError):self.get("/server.py")
        request=Request(self.base+"/",headers={"Host":f"gayathriraju.localhost:{self.http.server_port}"})
        with urlopen(request) as response:self.assertIn(b"Technology stack",response.read())
        request=Request(self.base+"/",headers={"Host":"untrusted.example"})
        with self.assertRaises(HTTPError) as exc:urlopen(request)
        self.assertEqual(exc.exception.code,403)

if __name__=="__main__":unittest.main()
