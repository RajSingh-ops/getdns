dom=document.getElementById("dom");
domn=document.getElementById("domainname");
doms=document.getElementById("domex");
dom.onclick=async function getDoms(){
    response=await fetch(`/check?domain=${domn.value}`,{
        method: "GET",
    })
    data=await response.json();
    if(data.exists){
        doms.innerText="Domain already exists❌";
    }
    else{
        doms.innerText=`${domn.value}.getdns.tk✅`;
    }
}