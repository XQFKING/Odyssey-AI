import {handleApi} from './api.js';
import {html} from './embedded.js';
export default {async fetch(request,env){const path=new URL(request.url).pathname;if(path.startsWith('/api/'))return handleApi(request,env);if(request.method!=='GET'&&request.method!=='HEAD')return new Response('Method not allowed',{status:405});if(path==='/favicon.ico')return new Response(null,{status:204});return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','x-content-type-options':'nosniff','cache-control':'no-cache'}})}};
