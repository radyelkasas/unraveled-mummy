<div align="center">

<a href="https://radyelkasas.github.io/unraveled-mummy/"><img src="assets/share.jpg" alt="مومياء مفكوكة" width="820"></a>

# مومياء مفكوكة · Unraveled Mummy

**فين تابوتي؟ لعبة مغامرات مصرية، حبلك فيها هو شاشك.**

[**صفحة اللعبة**](https://radyelkasas.github.io/unraveled-mummy/) · [**حمّل لويندوز**](https://github.com/radyelkasas/unraveled-mummy/releases/latest) · [الإعلان](https://radyelkasas.github.io/unraveled-mummy/#watch)

</div>

<div dir="rtl">

## الحكاية

توتي مومياء صغيرة بتمشي وهي نايمة. كل ليلة بيصحى في مكان غريب في المتحف، ولازم يرجع لتابوته. معاه شاشه بس: يرميه على مفتاح الحياة ويتعلّق بيه. لكن كل ما الحبل يطول، توتي نفسه بيتفك.

| | الليلة | إيه اللي مستنيك |
|---|---|---|
| 1 | قاعة المتحف | أول رمية شاش، وأول حفرة، وأول تابوت مش بتاعك |
| 2 | نور الحارس | الكشاف بيلف. اجري في الضلمة، واتجمّد في النور |
| 3 | كورة الشمس | مكتوب ممنوع اللمس. توتي لمس |
| 4 | فوق السطح | الأهرامات قدامك، والشمس قرّبت تطلع |

<table>
<tr>
<td><img src="assets/n1.webp" alt="الليلة الأولى"></td>
<td><img src="assets/n2.webp" alt="الليلة التانية"></td>
</tr>
<tr>
<td><img src="assets/n3.webp" alt="الليلة التالتة"></td>
<td><img src="assets/n4.webp" alt="الليلة الرابعة"></td>
</tr>
</table>

في كل ليلة 8 جعارين مستخبية، وبيها تفتح لتوتي إكليل وطربوش ونِمس ملكي وخوذة زرقا وتاج القطرين.

## التحكم

| الحركة | الزرار |
|---|---|
| امشي | <kbd>A</kbd> <kbd>D</kbd> أو الأسهم |
| نط | <kbd>Space</kbd> |
| ارمي الشاش | <kbd>E</kbd> أو <kbd>Shift</kbd> الشمال |
| وقفة | <kbd>Esc</kbd> أو <kbd>P</kbd> |

## التثبيت

1. نزّل `MummySetup` من [صفحة اللعبة](https://radyelkasas.github.io/unraveled-mummy/#download) أو من [Releases](https://github.com/radyelkasas/unraveled-mummy/releases/latest).
2. افتحه. مش محتاج صلاحيات مدير.
3. ممكن ويندوز ينبّهك، لأن البرنامج لسه من غير شهادة ناشر. قارن بصمة SHA-256 بالبصمة المكتوبة في صفحة اللعبة قبل ما تكمّل.

محتاج ويندوز 10 أو 11 (64 بت)، وحوالي 1 جيجا فاضية وقت التثبيت. نسخة الموبايل لسه مش جاهزة.

## التحديثات والأمان

اللعبة بتسأل الصفحة دي عن الجديد وهي بتفتح.

- **تحديث عادي:** تنزّله دلوقتي أو بعدين.
- **تحديث لازم:** اللعبة بتطلب التحديث قبل ما تكمّل.
- إشعار التحديث (`update.json`) موقّع بـ Ed25519، والمفتاح السري مش موجود هنا ولا جوّه اللعبة.
- كل ملف بيتفحص حجمه وبصمته قبل ما يتشغّل. أي ملف اتغيّر بيترفض.
- تقدّمك محفوظ في مكان منفصل، ومش بيتأثر بالتحديث.

## الريبو ده فيه إيه

| الملف | وظيفته |
|---|---|
| `index.html` و`style.css` و`page.js` | صفحة اللعبة، من غير أي مكتبات أو تتبّع |
| `assets/` | الصور والفيديوهات والخط |
| `update.json` | إشعار التحديث الموقّع |
| Releases | ملفات التثبيت |

كود اللعبة نفسه في ريبو خاص.

</div>

## In English

Toti is a small sleepwalking mummy who wakes up somewhere new in the museum every night and has to find his coffin. His own bandage is his rope, and the longer it gets, the more of him comes undone. Four nights, filmed scenes, a cat who knows the way, and hats to unlock.

- **Play:** Windows 10/11, 64-bit. [Download the installer](https://github.com/radyelkasas/unraveled-mummy/releases/latest); no administrator rights needed. It has no publisher certificate yet, so Windows may warn you: compare the SHA-256 on the [game page](https://radyelkasas.github.io/unraveled-mummy/#download).
- **Controls:** <kbd>A</kbd>/<kbd>D</kbd> walk, <kbd>Space</kbd> jump, <kbd>E</kbd> throw the bandage, <kbd>Esc</kbd> pause.
- **Updates:** signed with Ed25519 and checked by size and SHA-256 before anything runs.

---

© 2026. All rights reserved for the game, its art, sound and code. The font is Noto Naskh Arabic under the [SIL Open Font License](assets/fonts/LICENSE.txt).

Unraveled Mummy uses Unreal® Engine. Unreal® is a trademark or registered trademark of Epic Games, Inc. in the United States of America and elsewhere. Unreal® Engine, Copyright 1998 – 2026, Epic Games, Inc. All rights reserved.
