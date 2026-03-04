from fastapi import FastAPI
from fastapi.responses import RedirectResponse
from fastapi.staticfiles import StaticFiles
app=FastAPI()
app.mount('/static',StaticFiles(directory='static'),name='static')
@app.get('/')
def home():
    return RedirectResponse(url='/static/index.html')
@app.get('/check/')
def check(domain: str):
    return {'exists':True}