(function(){try{
if(localStorage.getItem("tp_demasque1"))return;
var id=JSON.parse(localStorage.getItem("toole_session")).user.id;
["tdc_","tdn_","tlp_","tlx_"].forEach(function(k){localStorage.removeItem(k+id)});
localStorage.removeItem("home:"+id);
localStorage.setItem("tp_demasque1","1");
location.reload();
}catch(e){}})();
