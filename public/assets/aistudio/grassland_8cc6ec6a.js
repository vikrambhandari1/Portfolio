// Drop <wind-meadow> into a positioned footer. No dependencies.
(() => {
  if (customElements.get('wind-meadow')) return;
  const source = new URL('field.webp', document.currentScript.src || document.baseURI);
  class Meadow extends HTMLElement {
    static observedAttributes = ['theme','paused'];
    constructor(){
      super();
      this.attachShadow({mode:'open'}).innerHTML = `<style>
      :host{display:block;position:absolute;inset:0;overflow:hidden;pointer-events:none;contain:strict}
      canvas{position:absolute;width:100%;height:100%;inset:0}
      </style><canvas></canvas><canvas></canvas>`;
      this.layers = Array.from(this.shadowRoot.querySelectorAll('canvas'));
      this.img = new Image();
      this.img.onload = () => this.layout();
      this.dark = matchMedia('(prefers-color-scheme:dark)');
      this.reduce = matchMedia('(prefers-reduced-motion:reduce)');
      this.time = 0;
      this.layout = this.layout.bind(this);
      this.run = this.run.bind(this);
      this.tick = this.tick.bind(this);
      this.size = new ResizeObserver(this.layout);
      this.view = new IntersectionObserver(([e])=>{this.visible=e.isIntersecting;this.run()});
    }
    connectedCallback(){
      this.setAttribute('aria-hidden','true');
      this.size.observe(this); this.view.observe(this);
      this.dark.addEventListener('change',this.layout);
      this.reduce.addEventListener('change',this.run);
      document.addEventListener('visibilitychange',this.run);
      if(!this.img.src) this.img.src = this.getAttribute('src') || source;
      this.layout();
    }
    disconnectedCallback(){
      this.size.disconnect(); this.view.disconnect();
      this.dark.removeEventListener('change',this.layout);
      this.reduce.removeEventListener('change',this.run);
      document.removeEventListener('visibilitychange',this.run);
      cancelAnimationFrame(this.frame);
    }
    attributeChangedCallback(name){if(this.isConnected) name==='theme'?this.layout():this.run()}
    layout(){
      const w=this.clientWidth,h=this.clientHeight;
      if(!this.isConnected || !w || !h || !this.img.naturalWidth) return;
      const mode=this.getAttribute('theme');
      const night=this.night=mode==='dark'||(mode!=='light'&&this.dark.matches);
      const d=Math.min(devicePixelRatio,2,2400/w,1800/h);
      // Preserve the hill line in panoramic footers and center the crop on narrow screens.
      const sx=Math.max(w/1080,h/585), sy=Math.max(h/585,sx*.66);
      const ox=(w-1080*sx)*.53, oy=(h-585*sy)*.57;
      this.left=-ox/sx; this.right=(w-ox)/sx;
      const [bg,fg]=this.layers.map(el=>{
        el.width=Math.round(w*d);el.height=Math.round(h*d);
        const c=el.getContext('2d');
        c.setTransform(d*sx,0,0,d*sy,d*ox,d*oy);
        return c;
      });
      this.ctx=fg;
      bg.drawImage(this.img,0,0,1080,585);
      let seed=14833;
      const rand=()=> (seed=seed*16807%2147483647)/2147483647;
      if(night){
        // Luminance-preserving blue hour grade, computed only at resize/theme change.
        const pixels=bg.getImageData(0,0,bg.canvas.width,bg.canvas.height), p=pixels.data;
        for(let i=0;i<p.length;i+=4){
          const y=(Math.floor(i/4/bg.canvas.width)/d-oy)/sy;
          const a=(p[i]*.27+p[i+1]*.61+p[i+2]*.12)/255;
          const sky=Math.max(0,Math.min(1,(p[i+2]-p[i]+45)/65));
          const b=a*a*(.58+.55*Math.min(1,y/340));
          p[i]=4+b*(30+sky*55);p[i+1]=12+b*119;p[i+2]=24+b*(86+sky*106);
        }
        bg.save();bg.resetTransform();bg.putImageData(pixels,0,0);bg.restore();
      }
      this.stars=Array.from({length:135},()=>[rand()*1080,rand()*173,rand()*.95+.25,rand()*6]);
      const ridge=[198,213,253,272,289,300,311,327,337,355,374,380,392,407,427,442,462,479,494];
      this.grass=[];
      for(let clump=0;clump<960;clump++){
        const x=rand()*1079, j=Math.floor(x/60);
        const line=ridge[j]+(ridge[j+1]-ridge[j])*(x/60-j);
        const y=line+16+rand()*(640-line);
        const depth=Math.min(1,(y-line)/245), len=(16+depth*49)*(.54+rand()*.77);
        const lean=rand()*.48, phase=rand()*6.28;
        if(x<this.left-110||x>this.right+60)continue;
        for(let k=0;k<7;k++){
          const l=len*(.47+rand()*.68), color=Math.floor(rand()*4);
          this.grass.push({x:x+rand()*32-16,y:y+rand()*17,l,lean:lean+rand()*.48-.24,
            phase:phase+rand(),width:(.55+rand()*1.7)*(.62+depth),color,head:rand()<.038});
        }
      }
      this.dust=Array.from({length:46},()=>[rand(),rand()*338+198,rand(),rand()*6.28]);
      this.paint();this.run();
    }
    run(){
      cancelAnimationFrame(this.frame);
      this.last=0;
      if(this.ctx && this.visible && this.isConnected && !document.hidden && !this.reduce.matches && !this.hasAttribute('paused'))
        this.frame=requestAnimationFrame(this.tick);
    }
    tick(ms){
      this.frame=requestAnimationFrame(this.tick);
      if(ms-this.last<32)return;
      this.time+=this.last?Math.min(.075,(ms-this.last)/1000):0;
      this.last=ms;this.paint();
    }
    paint(){
      const c=this.ctx,t=this.time,n=this.night, sin=Math.sin, cos=Math.cos;
      c.clearRect(-2,-2,1084,589);
      if(n)for(const [x,y,r,a] of this.stars){
        c.fillStyle='rgba(214,236,255,'+(.45+.24*sin(t*1.2+a))+')';
        c.beginPath();c.arc(x,y,r,0,6.29);c.fill();
      }
      const colors=n?['#06172744','#11434266','#54989355','#9dd4b643']:
        ['#455e2840','#82984566','#c4cb6857','#f5eb9d55'];
      // Traveling gusts share a phase across adjacent clumps. Roots remain anchored.
      for(const b of this.grass){
        const {x,y,l,width:w}=b;
        const wave=sin(.018*x+.031*y-2.45*t)+.52*sin(.039*x-.046*y-3.4*t);
        const bend=b.lean+.25+.26*wave+.085*sin(4*t+b.phase);
        const dx=l*bend, dy=l/Math.sqrt(1+.7*bend*bend);
        const X=x+dx,Y=y-dy, mid=x+dx*.19, rise=y-dy*.69;
        c.fillStyle=colors[b.color];c.beginPath();c.moveTo(x-w*.45,y);
        c.quadraticCurveTo(mid-w*.74,rise,X,Y);
        c.quadraticCurveTo(mid+w*.75,rise,x+w*.45,y);c.fill();
        if(b.head){
          c.fillStyle=n?'#b0e1ba56':'#ffea9977';
          c.beginPath();c.ellipse(X,Y,1.3,l*.09,Math.atan2(dx*.81,dy*.31),0,6.29);c.fill();
        }
      }
      for(const [start,base,s,a] of this.dust){
        const x=((start+t*(.022+.034*s))%1)*1120-20;
        const y=base+14*sin(t*1.4+a)+7*sin(x*.03);
        c.globalAlpha=(.49+.45*sin(t*1.8+a))*(.6+s*.4);
        c.fillStyle=n?'#ffe890':'#fffee3';
        c.beginPath();c.ellipse(x,y,.8+s*1.6,.6+s*.73,-.35,0,6.29);c.fill();
      }
      c.globalAlpha=1;
      if(!n){
        const x=(t*59+125)%1180-45,y=335+27*sin(t*1.8)+11*sin(t*4)-.048*x;
        c.save();c.translate(x,y);c.rotate(-.48+.35*cos(4*t));
        c.fillStyle='#9c4f36';c.fillRect(-3,-.8,7,1.6);
        for(const side of [-1,1]){
          const lift=2+4*(1+sin(t*26+side*.35));
          c.fillStyle=side===1?'#f59570':'#c45841';
          c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-12,-lift,side*7,-lift*1.5,1,0);c.fill();
        }
        c.restore();
      }
    }
  }
  customElements.define('wind-meadow',Meadow);
})();
