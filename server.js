const fast = require('fastify')({logger: true});
const port = 3000 ;
fast.get('/' ,async(request , reply)=>{
return({hello : "world"})
});


fast.post('/post' , async(request , reply) => {
return({message:'user created succesphully 😝'})
});

fast.listen({port},(err) => {
if(err) throw err 
console.log(`server is running on https://localhost:${port} & if errors fix the code retard`)
});

