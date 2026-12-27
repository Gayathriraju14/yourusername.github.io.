#!/usr/bin/env python3
"""Gayathri Raju local portfolio and private editor. Python 3.10+, zero dependencies."""
from __future__ import annotations
import argparse, html, io, json, mimetypes, re, secrets, sqlite3, sys, zipfile
from pathlib import Path
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse
from datetime import datetime, timezone

ROOT=Path(__file__).resolve().parent
FRONTEND=ROOT/"frontend"
ADMIN=ROOT/"admin"
DB=ROOT/"data"/"portfolio.sqlite3"
MAX_BYTES=1_500_000
TOKEN=secrets.token_urlsafe(32)
PROJECT_ART={"retail","heart","wrist","jobagent","ev","energy","ml","research","pipeline","warehouse","stream","monitor","retrieval"}
ANCHORS={"#home","#work","#skills","#about","#contact","#lab","#ml-lab","#role-fit","#recruiter","#transition","#roadmap","#tech-stack"}
SEED=json.loads((ROOT/"seed.json").read_text(encoding="utf-8"))

def now(): return datetime.now(timezone.utc).isoformat(timespec="seconds")
def connect():
    DB.parent.mkdir(parents=True,exist_ok=True)
    con=sqlite3.connect(DB,timeout=5)
    con.execute("CREATE TABLE IF NOT EXISTS portfolio (id INTEGER PRIMARY KEY CHECK(id=1), content TEXT NOT NULL, revision INTEGER NOT NULL, updated_at TEXT NOT NULL)")
    con.execute("CREATE TABLE IF NOT EXISTS history (revision INTEGER PRIMARY KEY, content TEXT NOT NULL, updated_at TEXT NOT NULL)")
    con.execute("INSERT OR IGNORE INTO portfolio VALUES (1,?,?,?)",(json.dumps(SEED,ensure_ascii=False),1,now()))
    con.commit()
    return con

def get_data():
    with connect() as con:
        content,revision,updated=con.execute("SELECT content,revision,updated_at FROM portfolio WHERE id=1").fetchone()
    return {"content":json.loads(content),"revision":revision,"updated_at":updated}

def text(value,label,limit=4000,optional=False):
    if type(value) is not str or len(value)>limit or (not optional and not value.strip()):
        raise ValueError(f"{label}: enter {'up to ' if optional else '1 to '}{limit} characters.")
    return value

def texts(value,label,count=100,limit=1000):
    if type(value) is not list or len(value)>count:
        raise ValueError(f"{label}: expected a list of up to {count} items.")
    for i,v in enumerate(value): text(v,f"{label} item {i+1}",limit)

def exact(obj,keys,label):
    if type(obj) is not dict or set(obj)!=set(keys):
        raise ValueError(f"{label}: unexpected or missing fields.")

def url(value,label):
    text(value,label,2048,True)
    if value:
        u=urlparse(value)
        if u.scheme!="https" or not u.hostname or u.username or u.password or any(c.isspace() for c in value):
            raise ValueError(f"{label}: use a valid https:// link.")

def choice(value,options,label):
    if type(value) is not str or value not in options: raise ValueError(f"{label}: invalid choice.")

def validate(d):
    exact(d,SEED,"Portfolio")
    profile=d["profile"];exact(profile,SEED["profile"],"Profile")
    for k,v in profile.items():
        if k=="education":
            if not isinstance(v,list) or len(v)>30:raise ValueError("Education: maximum 30 entries.")
            for i,row in enumerate(v):
                if not isinstance(row,list) or len(row)!=2:raise ValueError("Education requires title and details.")
                texts(row,f"Education {i+1}",2)
        elif k in {"linkedin","github"}: url(v,k)
        elif k=="email":
            text(v,k,254,True)
            if v and not re.fullmatch(r"[^\s<>@?&#\r\n]+@[^\s<>@?&#\r\n]+\.[^\s<>@?&#\r\n]+",v):raise ValueError("Email: enter a valid address.")
        else: text(v,k)
    for key,cap in (("projects",150),("skills",100),("milestones",50),("chapters",5)):
        if not isinstance(d[key],list) or len(d[key])>cap:raise ValueError(f"{key}: maximum {cap} records.")
    if len(d["chapters"])!=5:raise ValueError("The illustrated journey requires exactly five chapters.")
    ids=set()
    for p in d["projects"]:
        exact(p,SEED["projects"][0],"Project")
        text(p["id"],"Project identifier",80)
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*",p["id"]) or p["id"] in ids:raise ValueError("Project IDs must be unique lowercase slugs.")
        ids.add(p["id"])
        choice(p["category"],{"engineering","ml","research"},"Project category")
        choice(p["art"],PROJECT_ART,"Project artwork")
        for k in ("portfolio","planned"):
            if type(p[k]) is not bool:raise ValueError(f"{k}: invalid status.")
        for k in ("title","type","description","headline","problem","solution","gap"):text(p[k],k)
        texts(p["tags"],"Project technologies",30,100)
        texts(p["proof"],"Project evidence",25)
        url(p["repo_url"],"Repository URL")
    for s in d["skills"]:
        exact(s,SEED["skills"][0],"Skill");choice(s["status"],{"gap","evidence"},"Skill status")
        for k in ("title","label","body"):text(s[k],k)
        texts(s["tags"],"Skill technologies",30,100)
    for m in d["milestones"]:
        exact(m,SEED["milestones"][0],"Milestone")
        for k in ("title","priority","desc"):text(m[k],k)
        texts(m["checks"],"Milestone checklist",25)
    for c in d["chapters"]:
        exact(c,SEED["chapters"][0],"Chapter")
        for k,v in c.items():
            if k=="titleBreak":
                if type(v) is not bool:raise ValueError("Title line break must be true or false.")
            elif k=="tags":texts(v,k,20,100)
            elif k in {"left","right"}:
                if not isinstance(v,list) or len(v)!=3:raise ValueError("Scene cards need icon, title, subtitle.")
                texts(v,k,3,160)
            elif k=="link":
                if not isinstance(v,list) or len(v)!=2:raise ValueError("Chapter link needs label and destination.")
                text(v[0],"Link name",100);choice(v[1],ANCHORS,"Link destination")
            else:text(v,k,4000,optional=k=="titleAccent")
    exact(d["roles"],SEED["roles"],"Recruiter roles")
    for r in d["roles"].values():
        exact(r,SEED["roles"]["engineering"],"Recruiter role")
        for k in ("title","summary","demo"):text(r[k],k)
        choice(r["filter"],{"engineering","ml","research","completed","all"},"Role filter");choice(r["demoLink"],ANCHORS,"Role destination")
        texts(r["tags"],"Role technologies",30,100);texts(r["ids"],"Featured project IDs",10,80)
        if any(i not in ids for i in r["ids"]):raise ValueError("Recruiter featured project ID does not exist. Remove or update the ID.")
    return d

def save_data(content,rev):
    validate(content)
    with connect() as con:
        con.execute("BEGIN IMMEDIATE")
        old,oldrev,updated=con.execute("SELECT content,revision,updated_at FROM portfolio WHERE id=1").fetchone()
        if type(rev) is not int or rev!=oldrev:raise RuntimeError("Portfolio changed in another tab. Reload before saving.")
        con.execute("INSERT OR REPLACE INTO history VALUES (?,?,?)",(oldrev,old,updated))
        con.execute("UPDATE portfolio SET content=?, revision=?, updated_at=? WHERE id=1",(json.dumps(content,ensure_ascii=False),oldrev+1,now()))
        con.execute("DELETE FROM history WHERE revision < ?",(oldrev-29,))
        con.commit()
    return get_data()

def data_js(content):
    return ("window.PORTFOLIO_DATA = "+json.dumps(content,ensure_ascii=True,indent=2)+";\n").encode()

def generated_index(content):
    src=(FRONTEND/"index.html").read_text(encoding="utf-8")
    p=content["profile"]
    title=html.escape(p["name"]+" | "+p["headline"],quote=True)
    src=re.sub(r"<title>.*?</title>",lambda _:"<title>"+title+"</title>",src,count=1)
    src=re.sub(r'<meta property="og:title" content="[^"]*">',lambda _:'<meta property="og:title" content="'+title+'">',src,count=1)
    desc=html.escape(content["chapters"][0]["description"],quote=True)
    src=re.sub(r'<meta name="description" content="[^"]*">',lambda _:'<meta name="description" content="'+desc+'">',src,count=1)
    src=re.sub(r'<meta property="og:description" content="[^"]*">',lambda _:'<meta property="og:description" content="'+desc+'">',src,count=1)
    return src.encode("utf-8")

def export_files(content):
    """Only the public frontend and saved content. Never return editor or database files."""
    for p in sorted(FRONTEND.iterdir()):
        if p.is_file() and not p.name.startswith("."):
            if p.name=="portfolio-data.js": yield p.name,data_js(content)
            elif p.name=="index.html":yield p.name,generated_index(content)
            elif p.suffix in {".html",".js",".css",".png",".jpg",".jpeg",".webp",".svg",".ico",".pdf"}:yield p.name,p.read_bytes()
    yield ".nojekyll",b""

def build_zip(content):
    out=io.BytesIO()
    with zipfile.ZipFile(out,"w",zipfile.ZIP_DEFLATED) as archive:
        for name,payload in export_files(content):archive.writestr(name,payload)
    return out.getvalue()

class Handler(BaseHTTPRequestHandler):
    server_version="PortfolioEditor/1"
    def log_message(self,fmt,*args):print("[editor]",fmt%args)
    def valid_host(self):
        port=self.server.server_port
        return self.headers.get("Host") in {f"127.0.0.1:{port}",f"localhost:{port}",f"gayathriraju.localhost:{port}"}
    def send(self,payload,status=200,kind="text/plain; charset=utf-8",filename=None):
        self.send_response(status)
        self.send_header("Content-Type",kind)
        self.send_header("Content-Length",str(len(payload)))
        self.send_header("Cache-Control","no-store")
        self.send_header("X-Content-Type-Options","nosniff")
        self.send_header("X-Frame-Options","DENY")
        self.send_header("Referrer-Policy","no-referrer")
        self.send_header("Content-Security-Policy","default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'")
        if filename:self.send_header("Content-Disposition",f'attachment; filename="{filename}"')
        self.end_headers();self.wfile.write(payload)
    def json(self,value,status=200):self.send(json.dumps(value,ensure_ascii=False).encode(),status,"application/json; charset=utf-8")
    def read_file(self,filepath):
        if filepath.is_file():
            kind=mimetypes.guess_type(filepath.name)[0] or "application/octet-stream"
            self.send(filepath.read_bytes(),kind=kind)
        else:self.json({"error":"Not found"},404)
    def do_GET(self):
        if not self.valid_host():return self.json({"error":"Local host only"},403)
        path=urlparse(self.path).path
        if path in {"/admin","/admin/"}:return self.read_file(ADMIN/"index.html")
        if path in {"/admin.css","/admin.js"}:return self.read_file(ADMIN/path[1:])
        if path=="/api/content":return self.json({**get_data(),"csrf":TOKEN})
        if path=="/api/backup":return self.send(json.dumps(get_data()["content"],ensure_ascii=False,indent=2).encode(),kind="application/json",filename="portfolio-backup.json")
        if path=="/api/export":return self.send(build_zip(get_data()["content"]),kind="application/zip",filename="portfolio-public.zip")
        if path=="/preview":
            self.send_response(302);self.send_header("Location","/preview/");self.end_headers();return
        if path in {"/","/index.html","/preview/","/preview/index.html"}:return self.send(generated_index(get_data()["content"]),kind="text/html; charset=utf-8")
        if path in {"/portfolio-data.js","/preview/portfolio-data.js"}:return self.send(data_js(get_data()["content"]),kind="text/javascript; charset=utf-8")
        filename=path[len("/preview/"):] if path.startswith("/preview/") else path.lstrip("/")
        if re.fullmatch(r"[a-zA-Z0-9_.-]+",filename) and not filename.startswith(".") and Path(filename).suffix.lower() in {".html",".js",".css",".png",".jpg",".jpeg",".webp",".svg",".ico",".pdf"}:
            return self.read_file(FRONTEND/filename)
        return self.json({"error":"Not found"},404)
    def do_PUT(self):
        if not self.valid_host() or self.headers.get("Origin")!="http://"+self.headers.get("Host","") or not secrets.compare_digest(self.headers.get("X-Editor-CSRF",""),TOKEN):
            return self.json({"error":"Local editor request rejected."},403)
        if urlparse(self.path).path!="/api/content":return self.json({"error":"Not found"},404)
        if self.headers.get("Content-Type","").split(";")[0]!="application/json":return self.json({"error":"JSON required"},415)
        try:
            n=int(self.headers.get("Content-Length","0"))
            if not 0<n<=MAX_BYTES:return self.json({"error":"Invalid request size"},413)
            body=json.loads(self.rfile.read(n))
            if not isinstance(body,dict) or set(body)!={"content","revision"}:raise ValueError("Invalid save payload.")
            result=save_data(body["content"],body["revision"]);self.json(result)
        except (ValueError,TypeError,KeyError) as e:self.json({"error":str(e)},400)
        except RuntimeError as e:self.json({"error":str(e)},409)
        except sqlite3.Error:self.json({"error":"Database write failed. No changes committed."},500)

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command",nargs="?",default="serve",choices=["serve","export","backup","restore"])
    parser.add_argument("--port",type=int,default=8000)
    parser.add_argument("--output",type=Path)
    parser.add_argument("--input",type=Path,help="JSON backup for restore")
    args=parser.parse_args()
    saved=get_data()
    if args.command=="restore":
        if not args.input or not args.input.is_file():parser.error("Restore requires --input PATH to a valid JSON backup.")
        content=json.loads(args.input.read_text(encoding="utf-8"));result=save_data(content,saved["revision"]);print(f"Restored backup as revision {result['revision']} (prior revision retained in history).");return
    if args.command=="backup":
        out=args.output or ROOT/"portfolio-backup.json"
        if out.exists():parser.error("Backup path already exists. Choose another --output.")
        out.write_text(json.dumps(saved["content"],ensure_ascii=False,indent=2),encoding="utf-8");print(out);return
    if args.command=="export":
        out=args.output or ROOT/"public-build"
        if out.exists() and (not out.is_dir() or any(out.iterdir())):parser.error("Export folder must be new or empty. Choose another --output.")
        out.mkdir(parents=True,exist_ok=True)
        for name,payload in export_files(saved["content"]):(out/name).write_bytes(payload)
        print(f"Exported revision {saved['revision']} to {out}");return
    if not 1024<=args.port<=65535:parser.error("Choose a port between 1024 and 65535.")
    server=ThreadingHTTPServer(("127.0.0.1",args.port),Handler)
    print(f"Website: http://gayathriraju.localhost:{args.port}/ (or http://127.0.0.1:{args.port}/)\nPrivate editor: http://127.0.0.1:{args.port}/admin/\nLocal machine only. Ctrl+C stops.",flush=True)
    try:server.serve_forever()
    except KeyboardInterrupt:print("\nEditor stopped.")
    finally:server.server_close()

if __name__=="__main__":main()
