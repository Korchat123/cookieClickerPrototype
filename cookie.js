      const maxTime=1000;

        class btnClicker{
            level=0;
          //  step=10;
            constructor(name,reducetime,cost,text,step=10){
                this.name=name;
                this.reducetime=reducetime;
                this.cost=cost;
                this.text=text;
                this.step=step;
            }
        }
        const CursorClick=new btnClicker("cursorAuto",1,10,"CursorAuto");
        const GrandMaClick=new btnClicker("GrandMa",1.5,50,"GranMa",20);
        const FarmClick=new btnClicker("Farm",3,200,"Farm",100);
        const MineClick=new btnClicker("Mine",5,500,"Mine",200)
        let arrBtn=[CursorClick,GrandMaClick,FarmClick,MineClick];
        let totalcookie=0;

        






/////////// use for loop to auto open and close button first use in  function cookie count()
        function control(){
            setInterval(()=>{
           
                arrBtn.forEach(element => {
                    (totalcookie>=element.cost)?openBtn(element):disabledBtn(element); 
                  
                })              
            },20);

        }
//////////////// use for show count of cookie and click on cookie img

        const cookie=document.getElementById("cookiePic");
        
             cookie.addEventListener("click",(e)=>{ CookieCount(e);


             })





  function CookieCount(e=null){
            if(totalcookie) control();
            document.getElementById("countCookie").innerText++;
            totalcookie=document.getElementById("countCookie").innerText;
            floatingNumber(e);
            
        }

/////////////for floating number
        function floatingNumber(e){
                const num = document.createElement('div');
                 num.innerText = '+1';
                 num.className = 'floatingNum';

            const box=document.getElementById("CookieBox");
            if(e){
                 const rect = box.getBoundingClientRect();
                 num.style.left = `${e.clientX }px`;
                 num.style.top = `${e.clientY }px`;
            }
                 box.appendChild(num);

                setTimeout(() => {num.remove();}, 800);
        }


/////////////////// open + disabled button function//////////
      
    

        function openBtn(btnId){
            const autoClickBtn=document.getElementById(btnId.name);
            autoClickBtn.className="btn";
            autoClickBtn.disabled=false;

        }

        function disabledBtn(btnID){
            const autoClickBtn=document.getElementById(btnID.name);

            autoClickBtn.className="btnDis";
            autoClickBtn.disabled=true;

        //  console.dir(autoClickBtn);
        }


 ////////////////main auto click function       
        function Clicker(btnId){

            const x=(btnId.level+1)*btnId.reducetime;
            setInterval(()=>{CookieCount()},(maxTime/x).toFixed(2));
            console.log(btnId.level);

             btnId.level++;
            totalcookie=totalcookie-btnId.cost;
            btnId.cost+=btnId.step*btnId.level;

            document.getElementById("countCookie").innerText=totalcookie;

            const autoClickBtn=document.getElementById(btnId.name);
                    autoClickBtn.textContent=`${btnId.text} Cost: ${btnId.cost} Cookie`;



            const autoClickcontent=document.createElement("div");
            autoClickcontent.textContent=`${btnId.name} LEVEL ${btnId.level} autoClick every:  ${(maxTime/(1000*x)).toFixed(2)}  Sec`;
            document.getElementById("middleDiv").appendChild(autoClickcontent);
        }