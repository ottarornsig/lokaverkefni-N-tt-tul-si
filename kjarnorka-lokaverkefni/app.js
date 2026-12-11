const timelineButtons=[...document.querySelectorAll('.timeline-event')];
const eventDialog=document.querySelector('#event-dialog');
timelineButtons.forEach(button=>button.addEventListener('click',()=>{
 document.querySelector('#dialog-year').textContent=button.dataset.year;
 document.querySelector('#dialog-title').textContent=button.querySelector('.event-title').textContent;
 document.querySelector('#dialog-copy').textContent=button.querySelector('.event-copy').textContent;
 eventDialog.showModal();
}));
eventDialog.addEventListener('click',event=>{if(event.target===eventDialog)eventDialog.close();});

const accidentItems=[...document.querySelectorAll('.accident-entry')];
const mapLocations=[[51.389,30.099],[37.421,141.033],[40.153,-76.724],[55.708,60.848],[54.42,-3.497]];
if(window.L){
 const map=L.map('accident-map',{scrollWheelZoom:false}).setView([34,8],2);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; OpenStreetMap contributors',maxZoom:8}).addTo(map);
 accidentItems.forEach((item,index)=>{
  const title=item.querySelector('h3').outerHTML;
  const description=[...item.children].filter(child=>child.tagName==='P').map(child=>child.outerHTML).join('');
  L.marker(mapLocations[index]||[0,0]).addTo(map).bindPopup(`${title}${description}`,{maxWidth:340});
 });
}else{
 document.querySelector('#accident-map').textContent='';
}
