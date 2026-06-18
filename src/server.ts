import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true});

server.register(cors, {
    origin: "*",
    });

const teams = [
    {id:1, name:"aston martin", base: "reino unido"},
    {id:2, name:"haas", base: "italia"},
    {id:3, name:"rbr", base: "austria"},
];

const drivers = [
    {id:1, name:"hamilton", team: "mercedes"},
    {id:2, name:"bottas", team: "cadilac"},
    {id:3, name:"bortoleto", team: "audi"},
    {id:4, name:"norris", team: "mclaren"},
   
];

server.get("/teams",async(request,response)=>{
    response.type("application/json").code(200);
    return {teams};
});


server.get("/drivers",async(request,response)=>{
    response.type("application/json").code(200);
    return[{ drivers}];
});

interface DriverParams{
    id:string
}

server.get<{Params:DriverParams}>("/drivers/:id",async(request,response)=>{
    const id = parseInt(request.params.id);
    const driver = drivers.find(d => d.id === id);
    if(!driver){
        response.type("application/json").code(404);
    return{message:"driver_piloto nao encontrado"};
    }else{
        response.type("application/json").code(200);
    return{ driver};
    }
    });

server.listen({port:3333},()=>{
    console.log("server init");
})

