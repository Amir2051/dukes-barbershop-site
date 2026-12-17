const paths = {"/":["index.html","text/html; charset=utf-8"],"/index.html":["index.html","text/html; charset=utf-8"],"/style.css":["style.css","text/css; charset=utf-8"],"/assets/barber-chair.webp":["assets/barber-chair.webp","image/webp"]};
export default { async fetch(request) {
 const url=new URL(request.url);
 if(url.hostname!=="dukes.safenestt.com") return new Response("Not found",{status:404});
 if(url.protocol==="http:"){url.protocol="https:";return Response.redirect(url.toString(),308);}
 if(!["GET","HEAD"].includes(request.method))return new Response("Method not allowed",{status:405,headers:{Allow:"GET, HEAD"}});
 if(!Object.hasOwn(paths,url.pathname))return new Response("Not found",{status:404});
 const [file,type]=paths[url.pathname];
 const upstream=await fetch("https://raw.githubusercontent.com/Amir2051/dukes-barbershop-site/main/"+file,{method:request.method,redirect:"error"});
 if(!upstream.ok)return new Response("Preview temporarily unavailable",{status:502});
 return new Response(upstream.body,{headers:{"Content-Type":type,"Cache-Control":"public, max-age=300","X-Content-Type-Options":"nosniff","X-Robots-Tag":"noindex","Content-Security-Policy":"default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'"}});
}};
