from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
import pandas as pd
import torch
from transformers import DistilBertForSequenceClassification, DistilBertTokenizer
from transformers import T5Tokenizer, T5ForConditionalGeneration
import io
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi import FastAPI, Form, HTTPException
from model import generate_email_1

app = FastAPI()

origins = [
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=[""],
    allow_headers=[""],
)

# Load model and tokenizer at startup
model_path = "./full_fine_tuned_classification_model"  # Make sure the model is accessible
model = DistilBertForSequenceClassification.from_pretrained(model_path)
tokenizer = DistilBertTokenizer.from_pretrained(model_path)
model.eval()

@app.get("/")
async def hello():
    return "Go to post"

@app.post("/predict/")
async def predict_sentiment(file: UploadFile = File(...)):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed.")

    # Read the uploaded file into a pandas DataFrame
    contents = await file.read()
    try:
        df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading CSV: {str(e)}")

    # Check if 'review' column exists
    if 'review' not in df.columns:
        raise HTTPException(status_code=400, detail="CSV must contain a 'review' column.")

    # Tokenize reviews
    encodings = tokenizer(list(df['review']), truncation=True, padding=True, max_length=128, return_tensors='pt')

    input_ids = encodings['input_ids']
    attention_mask = encodings['attention_mask']

    positive_count = 0
    negative_count = 0

    with torch.no_grad():
        input_ids = input_ids.to(model.device)
        attention_mask = attention_mask.to(model.device)

        outputs = model(input_ids=input_ids, attention_mask=attention_mask)
        logits = outputs.logits
        preds = torch.argmax(logits, dim=1)

        positive_count += (preds == 1).sum().item()
        negative_count += (preds == 0).sum().item()

    # Return the results as JSON
    return JSONResponse(content={
        "positive_reviews": positive_count,
        "negative_reviews": negative_count,
        "total_reviews": positive_count + negative_count
    })

# Request body structure for form data
@app.post("/generate-email")
async def generate_email(
    business_name: str = Form(...),
    category: str = Form(...),
    prompt: str = Form(...),
):
    print(f"Received data: business_name={business_name}, category={category}, prompt={prompt}")
    # Path to the model directory (update this path accordingly)
    # model_dir = "./improved-email-marketing-model-final"

    # Generate email using the model
    generated_mail =generate_email_1(
        business_name,
        category,
        prompt
    )
    
    # If email generation fails
    if generated_mail is None:
        raise HTTPException(status_code=500, detail="Error generating email.")
    
    return {"generated_email": generated_mail}