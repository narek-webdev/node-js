1) What was the C10k problem, and why did the "one thread per request" model of
servers like Apache struggle with it?

Apache web server-ի որոշ մոդելներում յուրաքանչյուր connection-ի համար օգտագործվում էր առանձին thread կամ process։ Երբ server-ը պետք է սպասարկեր 10,000 միաժամանակյա 
connection, դա առաջացնում էր memory-ի մեծ ծախս և CPU-ի ծանրաբեռնվածություն՝ բազմաթիվ thread-երի context switching-ի պատճառով։

2) What did Ryan Dahl notice about the Flickr upload progress bar, and what idea did it
give him?

Ryan Dahl-ը Flickr-ում նկատեց, որ նկարի upload-ի progress-ը ստուգելու համար browser-ը անընդհատ HTTP requests էր ուղարկում server-ին։ Նա մտածեց, որ ավելի արդյունավետ կլինի օգտագործել persistent connection, որով server-ը կարող է progress-ի փոփոխությունները փոխանցել client-ին։

3) Node.js did not write its own JavaScript engine. Which engine does it use, who
created it, and why was it a good choice in 2009?

Node.js-ը օգտագործում է Google-ի կողմից ստեղծված V8 JavaScript engine-ը։ 2009 թվականին այն լավ ընտրություն էր, քանի որ V8-ը open-source էր, ուներ բարձր performance և օգտագործում էր JIT compilation՝ JavaScript-ը machine code-ի վերածելու համար։

4) Why was the creation of npm in 2010 so important for Node.js?
npm-ը հնարավորություն տվեց, module-ները առանձին տեղ պահել և դրանք հետո 
օգտագործել տարբեր project-ների մեջ: Node.js-ը հնարավորություն է տալիս JavaScript կոդը կատարել browser-ից դուրս, իսկ npm-ը հեշտացնում է JavaScript package-ների տարածումն ու կառավարումը։

5) Before Node.js, the web was split into "two worlds". What were they, and what
changed after Node.js?

Մինչև node.js-ը հիմնականում գրվում էին կայքերը (Front end: HTML, CSS, JS - Back end
PHP, JAVA, PYTHON) և apache web server-ի վրա: Node js-ը բերեց front end-ը back end-ին
նույն լեզվով կապելու հնարավորություն և non blocking I/O մեխանիզմ:

6) Explain the role of each folder in the Node.js repository: lib/ , src/ and deps/ .
Which language is mainly used in each?

lib-ը հիմնական js ական built in module-ների համար է ինչպիսիք են (fs, http, path, etc.)
src-ն կապում է մեր lib-ը deps-ի հետ internal binding-ի միջոցով, որը մեզ հնարավորություն է
տալիս, js-ով գրել կոդը որը կաշխատի OS-ի հետ:
deps-ը հիմնական c/c++ core կոդերն են, որոնք ապահովում են (libuv, event loop, I/O) 
գործողույթուններ, դրանց միջոցով ենք կապ հաստատում OS-ի հետ:

7) What is libuv, and why is it often called the "heart" of Node.js?

libuv-ին դա c-ով գրված առանձին գրադարան է, որը մեզ տրամադրում է event loop-ը և
հնարավորություն է տալիս աշխատել ֆայլային համակարգի, network request-ներ իարականացնել, 
առանց այս գրադարանի չեր աշխատի մեր node envoirment-ը:

8) Describe the path of fs.readFile('text.txt') through the three layers, from your
JavaScript code to the operating system and back.

Մեր կոդը require է անում lib folder-ի built in fs module-ը, կանչում ենք readFile
ֆունկցիան, որը իր պարամետրերով հանդերձ աշխատեցնում է lib folder-ի 
համապատասխան ֆայլի մեջ գտվող ֆունկցիան, այն ուղարկում է src-ին, որը
c++ միջավայրում աշխատեցնում է deps-ի մեջ գտնվող ֆայլը նրան տալիս է ամբողջ
info-ն (path օրինակ) և մեր libuv-ի մեջ գտնվող կոդը այն արդեն կարդում է disk-ից և հետ է
տալիս callback-ին:

9) Why did Ryan Dahl later create Deno? Name one difference from Node.js.

Deno-ն ավելի ժամանակակից JavaScript և TypeScript runtime է՝ TypeScript support-ով։ 
Հիմնական տարբերություններից մեկն այն է, որ Node.js-ում filesystem-ի և network-ի հասանելիությունը by default թույլատրված է, իսկ Deno-ում անհրաժեշտ է համապատասխան permissions տրամադրել։

10) In your own words: what does non-blocking I/O mean? Give one everyday example
(not from computers).

Non-blocking I/O նշանակում է, որ ծրագիրը կարող է սկսել I/O գործողություն և առանց դրա ավարտին սպասելու շարունակել մյուս աշխատանքները։


[B2] Browser vs Node.js globals

globalThis (browser - window object, node - global object contains for example 
setImmediate function)

window - (browser - window global object, node - window is not defined error)

document - (browser - DOM document structure, node - document is not defined error)

process - (browser - process is not defined, node - object contains process info)

console - in both codes it prints console object

setTimeout - same setTimeout function

Node.js-ում չկան window և document, քանի որ դրանք Browser-ի Web APIs են, 
որոնք նախատեսված են browser-ի պատուհանի և HTML document-ի հետ աշխատելու համար։ 
Node.js-ը աշխատում է browser-ից դուրս և այդ օբյեկտների կարիքը չունի։


1) Open lib/fs.js and find the line where internalBinding('fs') is used. Copy that
line. What does it connect to?

const binding = internalBinding('fs');

Այն ունի method-ներ (access, existsSync, fstat, open, readFileUtf8, etc.)

2) Find node_file.cc in src/ . In one sentence, what is its job?
պատասխանատու է filesystem-ի հետ կապված native operations-ի իրականացման համար։

3)  Open deps/ and list 5 folders you find there. For each one, write its role in one line
(use the lesson notes).

openssl - Node.js-ը օգտագործում է OpenSSL-ը՝ ապահովելու HTTPS, TLS և cryptographic operations։

uv - պատասխանատու է asynchronous I/O-ի, Event Loop-ի և Thread Pool-ի համար։

v8 - Google V8 JavaScript Engine-ի գրադարանն է

zlib - հիմնական նպատակը Data Compression և Decompression գործողությունների իրականացումն է

llhttp - HTTP Parser գրադարանն է, որը նախատեսված է HTTP/1.x requests և responses վերլուծելու համար։

4)  Open lib/ and name 5 modules you recognise or think you will use as a backend
developer.

fs, net, path, stream, os

C1. Predict the order (15 points)

Before running anything, read this code and write in answers.md the order in which the
letters will be printed.

console.log('A');

setTimeout(() => {
console.log('B');
}, 0);

Promise.resolve().then(() => {
console.log('C');
});

console.log('D');

ANSWER
// A, D, C, B
setTimeout 0, մենք ունենք default timer-ի չափ որը 0 չէ իրականում:


C2. Block the main thread (15 points)
Save this as blocking.js and run it.

const start = Date.now();

setTimeout(() => {
console.log(`Timer fired after ${Date.now() - start} ms (I asked for 100
ms)`);
}, 100);

// Busy loop: keeps the main thread busy for 2 seconds
while (Date.now() - start < 2000) {}

console.log('Busy loop finished');

ANSWER
// 'Busy loop finished', `Timer fired after 2004 ms (I asked for 100 ms)`

