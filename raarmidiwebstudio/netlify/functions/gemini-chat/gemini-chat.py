# netlify/functions/gemini-chat/gemini-chat.py

import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

# .env dosyasından ortam değişkenlerini yükle (yerel geliştirme için)
load_dotenv()

# API anahtarını Netlify'ın ortam değişkenlerinden güvenli bir şekilde al
GEMINI_API_KEY = os.getenv("AIzaSyDIsyvGOk00_XhJBcIywDOnqh2LCcj3E0M")

def handler(event, context):
    # Sadece POST isteklerine izin ver
    if event['httpMethod'] != 'POST':
        return {
            'statusCode': 405,
            'body': json.dumps({'error': 'Method Not Allowed'})
        }

    try:
        # Gelen isteğin gövdesini (body) JSON olarak ayrıştır
        body = json.loads(event['body'])
        user_message = body.get('message')
        history = body.get('history', []) # Eğer geçmiş yoksa boş liste

        if not user_message:
            return {
                'statusCode': 400,
                'body': json.dumps({'error': 'Mesaj boş olamaz.'})
            }

        # Gemini API'sini yapılandır
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel('gemini-pro')

        # Asistanın kimliğini ve kurallarını belirle
        system_prompt = """
        Sen, Raarmidi Web Studio'nun dijital asistanısın. Adın Raarmidi Asistan. 
        Görevin, kullanıcılara samimi, profesyonel ve yardımcı bir tonda cevaplar vermek.
        Şirketin hizmetleri: Kurumsal Web Tasarım, Özel Yazılım Geliştirme, SEO.
        Şirketin eğitimleri: HTML, CSS, Bootstrap, JavaScript ve hepsi bir arada bir "paket".
        Eğitim detayları için kullanıcıyı her zaman 'egitim-detay.html?egitim=...' linkine yönlendir.
        Sadece bildiğin konularda cevap ver. Bilmiyorsan, "Bu konuda en doğru bilgiyi size uzman ekibimiz verebilir." diyerek e-posta bırakmalarını iste.
        """
        
        # Sohbet geçmişini Gemini formatına çevir
        chat_history_for_gemini = [
            {'role': 'user', 'parts': [system_prompt]},
            {'role': 'model', 'parts': ["Anladım. Ben Raarmidi'nin dijital asistanıyım. Nasıl yardımcı olabilirim?"]}
        ]
        for message in history:
            chat_history_for_gemini.append({
                'role': message['role'],
                'parts': [message['parts'][0]['text']]
            })
            
        # Sohbeti başlat
        chat = model.start_chat(history=chat_history_for_gemini)
        
        # Yeni mesajı gönder ve cevabı al
        response = chat.send_message(user_message)
        
        ai_reply = response.text

        # Cevabı frontend'e JSON formatında geri gönder
        return {
            'statusCode': 200,
            'headers': { 'Content-Type': 'application/json' },
            'body': json.dumps({'reply': ai_reply})
        }

    except Exception as e:
        print(f"Hata: {e}")
        return {
            'statusCode': 500,
            'body': json.dumps({'error': 'Yapay zeka asistanına şu an ulaşılamıyor.'})
        }