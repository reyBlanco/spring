let D=document
let $ip=D.getElementById("ip")
let $port=D.getElementById("port")
let $nombre=D.getElementById("nombre")
let $pasatiempo=D.getElementById("pasatiempo")
let $botonEnviar=D.getElementById("botonEnviar")
let $bloqueRespuesta=D.getElementById("bloqueRespuesta")


let fnEnviar=async (objeto)=>{
    let {url,body,method,headers,msgError}=objeto

    let res= await fetch(url,{
        body:JSON.stringify(body),
        headers:headers,
        method:method
    })

    if(!res.ok){
        throw new Error(`${msgError}:  ${res.status}`);
    }

    return await res.json()
}

D.addEventListener("click",(event)=>{
    if(event.target===$botonEnviar){
        let obj={
            nombre:$nombre.value,
            pasatiempo:$pasatiempo.value
        }

        console.log(JSON.stringify(obj))
        
        let paquete={
            url:`http://${$ip.value}:${$port.value}/a`,
            body:obj,
            method:"POST",
            headers:{
                "Content-type":"Application/json"
            },
            msgError:"Error, codigo"
        }

        fnEnviar(paquete)
        .then(data=>{
            $bloqueRespuesta.innerHTML=JSON.stringify(data)
        })
        .catch(error=>{
            $bloqueRespuesta.innerHTML=JSON.stringify(error)
        })
    }
})