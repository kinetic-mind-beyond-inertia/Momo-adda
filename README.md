# Momo Adda V3 (Final) — Setup Guide

इस ZIP में आपके सभी फाइनल किए गए नियम और सुधार शामिल हैं:
1. **स्थायी ईमेल & Zero Quota Waste**: कोई `Change Email` नहीं और कोई `EmailJS` बिल ईमेल नहीं। बिना वेरीफाई किए लॉग-इन हो जाएगा, लेकिन अंदर आते ही **"Your email is not verified. Please verify it."** पॉप-अप दिखेगा।
2. **Weekly Verification Cooldown (7 दिन)**: यूज़र प्रोफ़ाइल और पॉप-अप से **हफ़्ते में केवल 1 बार** ही वेरिफिकेशन लिंक भेजा जा सकेगा।
3. **Rapido-Style 20 Delivery Codes (No Repeat)**: हर अकाउंट में 20 रैंडम 4-अंकों के कोड होंगे। हर नए ऑर्डर पर उन्हीं में से एक कोड रैंडम चुना जाएगा और पिछला कोड लगातार दोबारा नहीं आएगा।
4. **सुरक्षा और कोटा बचाव**: कस्टमर ऐप में 3 गलत पासवर्ड पर **1 घंटे का लॉक**, एडमिन पैनल में **1 मिनट का लॉक**, Eye Toggle, Forgot Password, OCR Screenshot Preview + Auto-filled UTR बैज, और बिना Composite Index वाला My Orders।
5. **Firestore Rules**: पहले Super Admin (`nadeem.par.rou@gmail.com`) लॉग-इन का Permission Denied बग फिक्स कर दिया गया है।
