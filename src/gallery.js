// Keep gallery navigation independent of the UI for deterministic tests.
export function getProjectImages(project) {
  const cover = project.image ? [{id:project.id,name:project.name,image:project.image,alt:project.alt}] : [];
  return [...cover,...(project.images||[]).filter(image=>image.image!==project.image).map((image,index)=>({...image,id:project.id+'-'+index,name:project.name}))];
}
export function moveGalleryIndex(index,step,length) {
  if(length<=0)return 0;
  return ((index+step)%length+length)%length;
}
