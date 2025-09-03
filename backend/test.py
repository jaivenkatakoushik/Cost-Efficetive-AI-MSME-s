from transformers import T5Tokenizer, T5ForConditionalGeneration

model_dir = "./improved-email-marketing-model-final"

try:
    tokenizer = T5Tokenizer.from_pretrained(model_dir)
    model = T5ForConditionalGeneration.from_pretrained(model_dir)
    print("Model and tokenizer loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")