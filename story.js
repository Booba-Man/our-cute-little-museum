const chapters=[
 ["25 May 2025","Just <i>friends.</i>","We met that day and both thought we’d just be friends. Aapne kabhi socha tha main hum dono ke liye poori website banaunga? 🤭","Us, madam ji ❤",108],
 ["Somewhere in between","You <i>noticed.</i>","I’d been offline for a while and you checked if I was okay. Then it happened again. It was such a small thing to you, probably. But I remember thinking, wait, she noticed I wasn’t there. I think that’s when I started falling for you.","Those brown eyes, always",76],
 ["9 November 2025","The pink <i>bouquet.</i>","Our talking stage ended that day. And madam ji, that pink bouquet was the first bouquet I’d ever given a girl. Look at my face holding it. I think you can tell how happy I was that it was for you.","My first bouquet for you",71,70],
 ["27 November 2025","The Mikasa <i>scarf.</i>","Madam ji, iss photo mein main kitna normal lag raha hoon na? 🤭 I’d planned to give you the Mikasa scarf at the café and wrap it around you myself. Aap saamne baithi thi aur meri itni himmat bhi nahi hui ki aapko de doon.","At the café, before the rickshaw ride",62],
 ["12 December 2025","I asked you <i>out.</i>","This time the flowers were white. I finally asked you to be my girlfriend. I’d already messed up my entire sleep schedule just to talk to you a little longer, and now I could finally call you my girl 🤭","The white ones",13],
 ["14 January 2026","Me, you &amp; <i>that box.</i>","We finally got to celebrate our first month properly. I had this whole plan to put the ring on your finger and kiss your hand. Phir aap saamne aa gayi. My hands shook so much I kept dropping the box. Multiple times, Yusra. Multiple times 😭","Only you make me this nervous",52,5,6,53,56,59],
 ["23 January 2026","My first <i>red rose.</i>","I’d given you flowers before, but this time you had one for me. Jaanuu, that red rose was the first flower anyone had ever given me. I couldn’t bring myself to let it go, toh maine usse frame karwa liya. Aur dekho, ab humare museum mein bhi hai. ❤","The one I framed",142,145,4,3],
 ["17 March 2026","One <i>white rose.</i>","Aapke haath mein itna bada bouquet tha aur main apna ek white rose dono haathon se pakad ke baitha tha 😭 It was the second flower you ever gave me. I love that we have a picture of us holding what we picked out for each other.","Your bouquet and my little rose",158,152,161,164,162,163,159,160],
 ["21 March 2026","The first time <i>on Eid.</i>","You held my arm for the first time. Bas, itna sa kiya tha aapne. And there I was, shivering with goosebumps, trying to look like I was completely fine.","Our Eid blues",42,43,44,46,48],
 ["21 April 2026","The sambar <i>incident.</i>","Pacific Mall. You held my arm again and my hands were shaking so badly I couldn’t even eat my sambar. I hope you know every time I remember this I start smiling all over again.","Aapki galti thi, madam ji",17,32,30,33,34,26,27,28,29],
 ["25 May 2026","A year of <i>knowing you.</i>","A whole year since we met. Somewhere between the random updates, fit checks, voice notes and me yapping about absolutely anything, you became the person I look for every time something happens.","One year since hello",11],
 ["3 June 2026","My moon <i>turns 19.</i>","My favourite thing about seeing you happy is that little moment when your smile turns into a laugh. I hope I get to see it on so many more of your birthdays, bachuu.","The birthday girl",15],
 ["12 June 2026","Six <i>months.</i>","I sent you a ring and a watch for our six months because I couldn’t be there with you. Par Jaanuu, kitna mann tha ki main khud aapki kalai pe watch baandhta, aapki ungli mein ring pehnata aur phir aapke dono haathon pe kiss karta. Bas uss din aapke paas hona tha. ❤","Kaash main khud pehna paata.",0],
 ["Around July 2026","Finding our <i>way back.</i>","We had a hard time, and we spent a little over a month apart. I know I hurt you, and I’m sorry. I want to listen better, especially on the difficult days. I’m grateful we found our way back to each other.","A page I wanted to write honestly",0],
 ["1 October 2026","Our first <i>hug.</i>","I hid my face in your shoulder because I was about to cry and I didn’t want you to see. I wish I could go back for just a few seconds and hold you a little longer.","I was trying so hard to act normal",25,16,123,124,126,127,130,131,132,89],
 ["8 October 2026","You asked for <i>my keys.</i>","We were near 9 Number Park and I was busy yapping. You took the keys from my hand, then slipped your fingers between mine. Mere dimaag mein hamesha kuch na kuch chalta rehta hai. And for once, everything went quiet. You gave me your black hair tie too. I wear it every day. And yes, my hands still shook when I tried to kiss yours.","One of the best days of my life",120,119,144],
 ["7 November 2026","A flower &amp; <i>a kiss.</i>","I came to your parking just to give you a flower. I wasn’t even expecting a hug. You held me and kissed my cheek for the first time so I wouldn’t cry. Later, in the photobooth, I kissed your cheek for the first time too. You gave me the ring I now wear on my chain. On the way back I was freezing on the bike, then you hugged me from behind and suddenly I was warm. We missed our goodbye hug. I still want that one.","The photo strips I carry",110,107,109,112,128,114,90,129],
 ["12 December 2026","A whole year <i>of us.</i>","A bouquet, a cake, and a boy who still blushes when you smile at him. A year ago I asked you out. Today I’d do it all over again. I’d probably still be shaking, though.","Happy one year to us, Jaanuu",157]
];
const chapterFilms={'17 March 2026':'v042'};
const blooms=[
[71,'9 November 2025','The pink ones','The first bouquet I ever gave a girl. I still remember how it felt to carry it to you.','9 Nov'],
[13,'12 December 2025','The day I asked you out','I brought you white flowers. And I got to go home thinking, “Yusra is my girlfriend.” 🤭','12 Dec'],
[142,'23 January 2026','My first red rose','I kept the rose, the tiny white flowers around it and the date. Ab jab bhi uss frame ko dekhta hoon, I remember how it felt to get my first flower from you.','Red rose'],
[152,'17 March 2026','My second flower','This time you got me a white rose. I keep looking at that photo of us on the sofa. Bas uss din thodi der aur aapke paas baithna tha.','White rose'],
[139,'From our little collection','One that stays','I love that this tiny pink crochet rose never has to wilt.','Crochet'],
[157,'12 December 2026','A year in bloom','A year since I asked you out. Still getting you flowers, still getting butterflies.','One year']
];
const objects=[
[144,'Your hair tie','8 October 2026','That little black hair tie goes on my wrist every day. My favourite thing to wear is technically yours.'],
[107,'The ring you gave me','7 November 2026','This one goes on my necklace. Some days I just hold it for a second and give it a little kiss.'],
[92,'Two photo strips','In my bag','I carry them around with me. Sometimes I take them out just to look at our faces.'],
[156,'Your jhumka','On my keys','It comes along for every ride. One little reminder of you, even on the days we’re miles apart.'],
[153,'Bhondu','Beside me at night','I hold him a little tighter on the nights I wish I could turn over and find you there.'],
[1,'Tiny hearts','A little keepsake','I love how a whole photograph of us fits inside something so tiny.'],
[154,'Paper kisses','In my phone case','Even when you’re far away, I get to carry your kisses around with me.'],
[133,'Gentle reminders','A whole deck','I keep imagining you sitting there writing on all these cards for me. How did I get this lucky?'],
[137,'Your little notes','In your handwriting','You wrote “You’re more than enough.” On the days I forget, I can read it in your handwriting.']
];
const scenes=[['hold','That hug',26,25],['kiss','Your kiss',28,41],['blush','My turn',26,65],['giggle','The giggles',28,87],['lean','A quiet second',26,105],['close','One more hug',28,140]];
const message=[
'Yusra,',
'I started putting all of this together because I missed you. Phir I kept stopping at every other picture because I’d remember something else from that day. I was supposed to be making a website and instead I was sitting here smiling at my phone like an idiot.',
'Do you know what I’d put in here if I could save a feeling? That walk near 9 Number Park. I don’t even remember what I was talking about. I remember you asking for the keys. I remember your fingers finding mine. And I remember how quiet it got in my head. I wish I could let you feel that little bit of peace you gave me.',
'I still find it so funny that I once woke up early, told you and my parents that my laptop needed repairing, and went through all that just to go for a walk with you. Honestly, I’d do it again. I miss doing ordinary things with you. I miss the way you grab my arm and pull me closer. Jab aap mere upar apna haq jatati ho na, I still get butterflies.',
'I love your brown eyes so much they ended up on my wallpaper. I love those tiny moles near your lips and chin. And I love that I can tell when you’re about to start laughing just by looking at your smile. But the thing I fell for was you noticing I’d been gone a little too long and checking on me. You make people feel cared for in ways you probably don’t even notice.',
'I can’t get over us sitting there on that sofa in March. You with your pink roses and lilies, me with my white rose. I used to get so excited just imagining your face when I’d bring you flowers. And then you got me that red rose in January and I finally understood why. I’m so glad I framed it.',
'You once told me I don’t say this enough. I’m so proud of you, Yusra. I’m proud of how much you care, how you keep trying on the days you’re tired, and the person you are when nobody’s watching. I hope I get much better at telling you that out loud.',
'That voice note you sent while I was asleep, the one where you told me how it felt to be in love with me? I saved it. I still listen to it when I’m having a rough day. And I love your random little videos and fit checks just as much. Even when it’s just you telling me something small that happened, for a minute I get to be there with you.',
'And bachuu, on the days you don’t feel like talking, we can just sit quietly on call. You can tell me a little, tell me later, or change your mind halfway through. I’ll listen. You can be enough for yourself and still let me bring you cake and help with the little things. Mujhe achha lagta hai aapke liye karna.',
'Until I get to hold you again, your hair tie is on my wrist, your ring is close to my heart, our photo strips are in my bag, and Bhondu is doing a very serious job of keeping me company.',
'Agli baar milenge toh pehle woh goodbye hug jo reh gaya tha. And then, madam ji, please hold my hand still for a second. I’ve been trying to kiss yours for a very long time now 🤭',
'I love you, my moon. I hope you smiled reading this as much as I did making it.'
];
