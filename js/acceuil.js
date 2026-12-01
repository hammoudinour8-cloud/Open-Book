function verif1(){
    n=document.getElementById("nom").value;
    p=document.getElementById("prenom").value;
    mail=document.getElementById("mail").value;
    mdp=document.getElementById("motdepasse").Value;
    if (n=="" || n.length<2 || !isNaN(n)){
        alert("nom invalid!! ");
        return false;
    } 
    if (p=="" || n.length<2 || !isNaN(n)){
        alert("prenom invalide!!");
        return false;
    }
    pat=mail.indexOf("@");
    ppoint=mail.indexOf(".");
    if (mail==="" || pat<4 || ppoint<9 || mail.length<13){
        alert("Email doit etre contient les duex caractere @ et .");
        return false;
    }
    if (mdp=="" || mdp.length<8){
        alert("mot de passe doit etre superieur a 8 characteres et chiffres");
        return false;
    }
}
function verif2(){
    pat=mail.indexOf("@");
    ppoint=mail.indexOf(".");
    if (mail==="" || pat<4 || ppoint<9 || mail.length<13){
        alert("Email doit etre contient les duex caractere @ et .");
        return false;
    }
    if (mdp=="" || mdp.length<8){
        alert("mot de passe doit etre superieur a 8 characteres et chiffres");
        return false;
    }

}