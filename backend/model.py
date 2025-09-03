"""
import torch
from transformers import T5Tokenizer, T5ForConditionalGeneration

# Load the pre-trained model and tokenizer
def load_email_model(model_dir):
    try:
        tokenizer = T5Tokenizer.from_pretrained(model_dir)
        model = T5ForConditionalGeneration.from_pretrained(model_dir)
        return model, tokenizer
    except Exception as e:
        print(f"Error loading model: {e}")
        return None, None

# Generate the email content based on input parameters
def generate_email(business_name, category, prompt, model, tokenizer, max_length=256):
    # Create the input text to feed into the model
    input_text = f"Business Name: {business_name}. Category: {category}. Prompt: {prompt}"
    
    # Tokenize the input text and ensure it's appropriately truncated
    inputs = tokenizer(input_text, return_tensors="pt", truncation=True, padding=True)

    # Generate the email content
    with torch.no_grad():
        outputs = model.generate(
            **inputs,
            max_length=max_length,
            num_beams=5,
            early_stopping=True
        )

    # Decode the generated output into human-readable text
    generated_text = tokenizer.decode(outputs[0], skip_special_tokens=True)
    return generated_text

# Wrapper function to load the model and generate an email
def generate_email_for_request(model_dir, business_name, category, prompt):
    model, tokenizer = load_email_model(model_dir)
    
    # Check if the model is loaded properly
    if model is None or tokenizer is None:
        return "Failed to load model."
        # return None
    
    # Call the generate_email function to generate the email content
    email_content = generate_email(
        business_name=business_name,
        category=category,
        prompt=prompt,
        model=model,
        tokenizer=tokenizer
    )

    return email_content
"""
import torch
from transformers import T5Tokenizer, T5ForConditionalGeneration
import traceback

# Constants
# device = torch.device("cpu")  # Ensure model runs on CPU only
max_input_length = 512  # Adjust based on your model's max input length
max_target_length = 250  # Adjust based on your requirements for the output length

model_save_name = "./improved-email-marketing-model-final"  # Path to your model directory

# Function to load the email generation model
def load_email_model(model_dir=model_save_name):
    try:
        print(f"Loading model from {model_dir}...")
        
        # Load the model and tokenizer
        model = T5ForConditionalGeneration.from_pretrained(model_dir)
        tokenizer = T5Tokenizer.from_pretrained(model_dir)

        # Move model to CPU
        # model = model.to(device)
        print("Model loaded successfully")

        return model, tokenizer
    except Exception as e:
        print(f"Error loading model: {e}")
        # traceback.print_exc()
        return None, None

# Function to count words in the generated email
def count_words(text):
    return len(text.split())

# Function to post-process email (you can adjust this based on your needs)
def post_process_email(text, business_name):
    # Example post-processing
    # You could clean up extra spaces, formatting, etc. Here it's a simple placeholder.
    return text.strip()

# Function to generate email with improved reliability
def generate_email_1(business_name, category, prompt, model=None, tokenizer=None, model_dir=model_save_name):
    # Load model if not provided
    if model is None or tokenizer is None:
        model, tokenizer = load_email_model(model_dir)
        if model is None :
            return tokenizer

    try:
        # Format input with detailed instructions
        input_text = (f"Create a specific, detailed email marketing message for {business_name}, "
                     f"a {category} business. "
                     f"Include subject line, greeting, body with offer details, "
                     f"clear call-to-action, and sign-off. Write between 100-250 words. "
                     f"Task: {prompt}")

        # Print debug info
        input_length = len(input_text.split())
        print(f"Input length: {input_length} words")

        # Check if input is too long
        if input_length > max_input_length // 2:  # Rough estimate of tokens/words
            print("Warning: Input text may be too long, truncating...")

        # Tokenize input safely
        input_encoding = tokenizer(
            input_text,
            return_tensors="pt",
            max_length=max_input_length,
            truncation=True
        )

        # Move to CPU (already set to CPU)
        input_ids = input_encoding.input_ids
        
        attention_mask = input_encoding.attention_mask

        # Print debug info
        print(f"Tokenized input shape: {input_ids.shape}")

        # Set model to eval mode
        model.eval()

        # Generate with error handling
        with torch.no_grad():  # Prevent gradient calculation
            try:
                # Start with safer/simpler generation params
                outputs = model.generate(
                    input_ids=input_ids,
                    attention_mask=attention_mask,
                    max_length=max_target_length,
                    num_beams=4,
                    temperature=0.8,
                    top_p=0.9,
                    repetition_penalty=1.2,
                    length_penalty=1.0,
                    early_stopping=True,
                    do_sample=True
                )

                # Decode output
                generated_text = tokenizer.decode(outputs[0], skip_special_tokens=True)

                # Post-process
                processed_text = post_process_email(generated_text, business_name)

                # Check length
                word_count = count_words(processed_text)
                print(f"Generated {word_count} words")

                return processed_text

            except RuntimeError as e:
                print(f"Error during generation: {e}")
                return "Failed to generate email"

    except Exception as e:
        print(f"Error generating email: {e}")
        traceback.print_exc()
        return f"Failed to generate email: {str(e)[:200]}..."
