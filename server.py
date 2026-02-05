from flask import Flask
import time
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/')
def root():
    return {"message": "it works"} 

@app.route('/timeout')
def it_takes_some_time():
    time.sleep(5)
    return {"message": "uuuu am done"}

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000)