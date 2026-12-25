# Safety aur privacy: kya kabhi paste na karein

*AI ki bunyaad · beginner · 5 min · checked 2026-12*

**Raaz chat se door rakhein aur jahan app ijazat de wahan history ya training band karein.**

## Ye kabhi paste na karein

- Password, one-time code (OTP), recovery code.
- API key aur token.
- Bank card number, bank login, ID card ya passport number.
- Clients ka private data: naam, phone number, contract, medical record.
- Company ki khufia files, jab tak employer ijazat na de.

```
GHALAT: "Ye mere server ka login hai: admin / Pass@123, site theek karo."
SAHI:   "Plugin badalne ke baad meri site par error 500 aata hai.
         Password mat mango. Logs check karne ke steps do."
```

## Pehle details chhupayein

Paste karne se pehle asli data ki jagah jhoote placeholders rakhein.

```
Pehle:  "Ali Raza, CNIC 35202-1234567-1, ABC Traders ka Rs 85,000 deta hai."
Baad:   "[Client A], [ID], [Company] ka [Amount] deta hai."
```

## Settings mein kya dhoondein

Har app alag hai aur menu badalte rehte hain, is liye **Settings** kholein aur in jaisay lafz dhoondein:

- **Chat history / memory**: agar chats save nahi karwani to band karein.
- **Improve the model / training / data controls**: dekhein ke aap ki chats model train karne ke liye istemal ho sakti hain ya nahi; app option de to band karein.
- **Temporary / incognito chat**: aik dafa ke private sawal ke liye.
- **Delete chats / export data**.

## Aur mehfooz aadatein

1. AI account par mazboot, alag password aur two-step login rakhein.
2. Account ya API key kisi ko share na karein.
3. API key leak ho jaye to delete karke nayi banayein.
4. Browser add-ons aur aisi "free" AI sites se bachein jo aap ka login maangti hain.

> **Warning:** Client ya employer ke liye AI istemal karein to unke rules pehle parhein. Un ka data aap ka nahi, paste karne ka haq nahi.

## Try karein

```
Here is a text with private details. Rewrite it by replacing names, phone numbers, ID numbers and money amounts with safe placeholders like [Client A] or [Amount]. Keep the meaning. Then list what you replaced.

{{text with private details}}
```

## Quiz

1. Chat mein kya paste karna mehfooz hai?
   - Bank ka password
   - API key
   - **Aisa text jis mein asli naam placeholders se badal diye gaye** ✓
   - Placeholders private data ko bahar rakhte hain.
2. Training aur history ke options aam tor par kahan milte hain?
   - **App ki Settings mein (data controls)** ✓
   - Phone ke camera mein
   - Settings kholein aur data controls ya history dhoondein.

## Sources

- https://privacy.claude.com/
- https://help.openai.com/en/articles/7730893-data-controls-faq
- https://support.google.com/gemini/answer/13594961
