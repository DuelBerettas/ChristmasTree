//hinh nen
document.body.style.backgroundColor = "#EFE4B0";
document.body.style.backgroundImage = "url(bg.png)";
let phrase_1 = true;
let phrase_2 = false;

//tuyet roi
let snow_list = [];
function snow_fall(){
          const snow = document.createElement("div");
          
          snow.innerHTML = "*";
          snow.style.color = "#B0E0E6";
          let x =  Math.random()*window.innerWidth;
          let y = -20;
          let speed = Math.random()*3 +2.5;
          let direction = Math.random()<0.5 ? -1:1;
          let velocity = Math.random()*0.5 +0.5;
          snow.style.position = "fixed";
          
          snow.style.fontSize = "40px";
          snow.style.left = x+"px";
          snow.style.top = y +"px";
          document.body.appendChild(snow);

          snow_list.push({
                    element:snow,x:x,y:y,speed:speed,
                    direction:direction, velocity:velocity
          });

}
function falling(){
          for(let i =snow_list.length-1;i>=0;i--){

                    const object =snow_list[i];

                    if(object.y>innerHeight){
                              object.element.remove();
                              snow_list.splice(i,1);
                              continue;
                    }

                    object.y += object.speed;
                    if(Math.random()<0.05) object.direction *= -1;
                    object.x += object.velocity* object.direction;
                    object.element.style.top = object.y + "px";

                    object.element.style.left = object.x +"px";
          }

}

//merry christmas
const wel = document.getElementById("wel");
wel.textContent = "Merry Christmas";
wel.style.color = "#B5001C";
wel.style.fontSize = "5vw";
wel.style.textAlign = "center";

//xoáy xoày xoay
function rotate(){
          if(fa>=360) fa=0;
          fa +=5;
          img.style.transform= `rotate(${fa}deg)`;
          aura.style.transform = `rotate(${fa+2.5}deg)`;
          requestAnimationFrame(rotate);
}
let fa = 0;
let img = document.createElement("img");

// bắn 
let arrow_spec = [];

function add_arrow(){
          if(arrow_spec.length >0) return;
          let rad = (fa-45) * Math.PI/180;
          let arrow = document.createElement("div");          
          let arrow_img = document.createElement("img");
          arrow_img.src = "tvb.png";
          arrow_img.style.transform = `rotate(${fa}deg)`;
          
          arrow.style.position = "fixed";
          arrow_img.style.width = img.style.width;
          arrow_img.style.height  = "auto";
          arrow.appendChild(arrow_img);
          let rect = img.getBoundingClientRect();
          let a_x = rect.left ;
          let a_y = rect.top ;
          arrow.style.left = a_x + "px";
          arrow.style.top = a_y + "px";
          arrow_spec.push({
                    element: arrow,
                    x: parseFloat(a_x) ,
                    y :parseFloat(a_y) ,
                    rad:rad,

          })
          document.body.appendChild(arrow);
}
function shoot(){
          if(arrow_spec.length ==0) return;
          const speed = 30;



          for(let object of arrow_spec){
                    if(object.x> innerWidth + 150 ||
                    object.x <-150 ||
                    object.y>innerHeight+150||
                    object.y<-150){
                    
                    object.element.remove();
                    arrow_spec.splice(0,1);
                    continue;


                    }
                    object.x += speed*Math.cos(object.rad);
                    object.y += speed*Math.sin(object.rad);
                    object.element.style.left = object.x +"px";
                    object.element.style.top = object.y + "px";
          }
          
          
}
function shoot_loop(){
          shoot();
          check();
          requestAnimationFrame(shoot_loop);
}
let img_arrow =document.createElement("img");
let giftbox_img = document.createElement("img");
let aura = document.createElement("img");
let shooted = false;

function check(){
          let giftbox_rect = giftbox_img.getBoundingClientRect();
          for(let object of arrow_spec){
                    let rect = object.element.getBoundingClientRect();
                    let centreX = (rect.left + rect.right)/2;
                    let centreY = (rect.top + rect.bottom)/2;
                    if(
                              giftbox_rect.left <= centreX &&
                              centreX <= giftbox_rect.right &&
                              giftbox_rect.top <= centreY &&
                              centreY <= giftbox_rect.bottom
                    ){
                              shooted = true;
                              giftbox_img.remove();
                              aura.remove();
                              explode(giftbox_rect.x+giftbox_rect.width/2, giftbox_rect.y +giftbox_rect.height/2);

                              update_particle();
                    }

          }
          

}
//phrase 2 

let tree = [
          "*",
          "M",
          "MI",
          "MIN",
          "MINH",
          "MINH ",
          "MINH H",
          "MINH HA",
          "|||",
          "|||",
];

let tree_spec = [];

let current = 0;
let speed = 7;
let letter_delay = 12;
let fontSize, gap, start_y;

function resize_tree(){

          let w = window.innerWidth;
          let h = window.innerHeight;

          fontSize = Math.min(w * 0.09, 40);
          gap = Math.min(h * 0.07, 35);

          start_y = h * 0.2;

}



window.addEventListener("resize", resize_tree);

function create_line(){

          if(current >= tree.length) return;

          let word = tree[current];

          let line = document.createElement("div");
          line.style.fontFamily = "Baloo, cursive";
          line.style.fontWeight = "700";
          line.style.position = "fixed";
          line.style.left = "50%";
          line.style.top = "0px";
          line.style.transform = "translateX(-50%)";
          line.style.display = "flex";
          line.style.gap = "2px";

          let letters = [];

          for(let i = 0; i < word.length; i++){

                    let char = document.createElement("span");

                    char.textContent = word[i];
                    char.style.fontSize = fontSize + "px";
                    char.style.fontFamily = "'Baloo 2', cursive";
                    char.style.fontWeight = "700";
                    char.style.color = "#B5001C";
                    char.style.display = "inline-block";

                    line.appendChild(char);

                    letters.push({
                              element: char,
                              y: -50,
                              target_y: 0,
                              delay: i * letter_delay
                    });
          }

          document.body.appendChild(line);

          tree_spec.push({
                    element: line,
                    letters: letters,
                    frame: 0,
                    target_y: start_y + current * gap
          });

          current++;
}



function update_tree(){

          let last = tree_spec[tree_spec.length - 1];

          if(!last || last.letters.every(p => p.y >= p.target_y)){

                    if(current < tree.length){
                              create_line();
                    }
          }

          for(let row of tree_spec){

                    row.frame++;

                    for(let p of row.letters){

                              if(row.frame >= p.delay && p.y < row.target_y){

                                        p.y += speed;

                                        if(p.y > row.target_y){
                                                  p.y = row.target_y;
                                        }

                                        p.element.style.transform =
                                        `translateY(${p.y}px)`;
                              }
                    }
          }

          requestAnimationFrame(update_tree);
}
let start_p2 = false;

function p_2(){
          img.remove();
         resize_tree(); 
          create_line();
          update_tree();
          
}


//

let star_spec = [];
// nổ
let particles = [];

function explode(x,y){
          let star = document.createElement("div");
        

          star.innerHTML = "*";
          
          
          star.style.fontSize = "100px";


          star.style.color = "#FFE614";
          star.style.position = "fixed";
          

          document.body.appendChild(star);

          
          
          
          let star_vx = ( Math.random() -0.5)*6;
          let star_vy = -Math.random()*8 -10;
          
          star_spec.push({
                    element :star,
                    
                    x_0 :x,
                    y_0:y ,
                    x:x,
                    y:y,
                    vx :star_vx,
                    vy :star_vy,
                    t : 0,

          })
          for(let i = 0;i<80;i++){
                    
                    let particle = document.createElement("div");

                    particle.style.width ="10px";
                    particle.style.height = "10px";
                    particle.style.position = "fixed";
                    particle.style.backgroundColor = "#850014";
                    particle.style.left = x+"px";
                    particle.style.top = y+"px";
                    document.body.appendChild(particle);
                    
                    particles.push({
                              element: particle,
                              
                              x_0:x,
                              y_0:y,
                              x:x,
                              y:y,
                              vx:( Math.random() -0.5)*6,
                              vy : -Math.random()*10 -3,
                              t: 0,
          })

          }
}
let g = 0.05;
let start = false;
function update_particle(){
          for(let s of star_spec){
                    s.x = s.x_0 +s.vx*s.t;
                    s.y = s.y_0 +s.vy*s.t + g*s.t*s.t*0.5;
                    
                    s.element.style.left = s.x - s.element.offsetWidth/2 + "px";
                    s.element.style.top = s.y - s.element.offsetHeight/2 + "px";

                    if(s.y >innerHeight+100){
                              for(let p of particles){
                                        p.element.remove();
                              }
                              particles = [];
                              for(let a of arrow_spec) {
                                        a.element.remove();
                              }
                              arrow_spec = [];   
                              star_spec =[];
                              start = true;                        
                    }

                    s.t ++;
          
          }

          for(let i =particles.length-1; i>=0;i--){
                    
                    let p = particles[i];
                    p.x = p.x_0 + p.vx*p.t;
                    p.y = p.y_0 +p.vy*p.t +g*p.t*p.t*0.5;

                    p.element.style.left = p.x + "px";
                    p.element.style.top = p.y +"px";
                    p.t++;
                    
          }
          g+= 0.003;
          requestAnimationFrame(update_particle);
          if(start && !start_p2){
                    p_2();
                    start_p2 = true;
          }
}


if(phrase_1){

//anh cay cung
          const container = document.getElementById("image-container");
          

          img.src = "BOW.png";
          img_arrow.src= "tvb.png";
          giftbox_img.src= "giftbox.png";
          aura.src = "halo.png";
          giftbox_img.style.position = "fixed";
          aura.style.position = "fixed";
          //vi tri 
          img.style.position = "absolute";
          
          if(innerWidth <= 700){
                    img.style.width = "300px";
                    img.style.height= "300px";
                    img.style.left = `${innerWidth*0.01}px`;
                    img.style.top = `${innerHeight*0.8}px`;

                    giftbox_img.style.width = "250px";
                    giftbox_img.style.height = "250px";
                    giftbox_img.style.left = `${innerWidth*0.6}px`;
                    giftbox_img.style.top = `${innerHeight*0.25}px`;
          }
          else if(700 < innerWidth&&innerWidth<=1100){ 
                    img.style.width = "75px";
                    img.style.height = "75px";
                    img.style.left = `${innerWidth *0.25}px`;
                    img.style.top= `${innerHeight*0.75}px`; 

                    giftbox_img.style.width = "100px";
                    giftbox_img.style.height = "100px";
                    giftbox_img.style.left = `${innerWidth*0.6}px`;
                    giftbox_img.style.top = `${innerHeight*0.25}px`;
          }
          else{ 
                    img.style.width = "134px";
                    img.style.height = "134px";
                    img.style.left = `${innerWidth *0.25}px`;
                    img.style.top= `${innerHeight*0.75}px`; 

                    giftbox_img.style.width = "400px";
                    giftbox_img.style.height = "400px";
                    giftbox_img.style.left = `${innerWidth*0.5}px`;
                    giftbox_img.style.top = `${innerHeight*0.25}px`;
          }
          
          
          let w = parseFloat(giftbox_img.style.width);
          let h = parseFloat(giftbox_img.style.height);
          aura.style.width =w*1.5+ "px";
          aura.style.height =h *1.5 + "px";
          aura.style.left = parseFloat(giftbox_img.style.left)-parseFloat(aura.style.width)/2+w/2+"px";
          aura.style.top = parseFloat(giftbox_img.style.top)-parseFloat(aura.style.height)/2+(h/2) +"px";
          
          
          container.appendChild(img);
          if(!shooted ){
                    document.body.appendChild(aura);
                    document.body.appendChild(giftbox_img);
                    
          }
          rotate();
          
          document.addEventListener("keydown", function(event){
                    if(event.code == "Space") add_arrow();
          });
          document.addEventListener("pointerdown",function(){
                    add_arrow();
          } );

          
          shoot_loop();


}

setInterval(snow_fall,80);
setInterval(falling, 20);
