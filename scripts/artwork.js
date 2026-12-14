// 8NAP Patron Pass 2027 • 256ART • vanilla Canvas 2D
// Canvas v4. Fixed geometry and texture for every holder.
(() => {
  const {sin,cos,abs,PI,min,max}=Math, rad=PI/180
  const surface=()=>document.createElement('canvas')
  const canvas=surface(), ctx=canvas.getContext('2d')
  document.body.appendChild(canvas)
  canvas.style.cssText='display:block;position:absolute;inset:0;margin:auto;height:auto;touch-action:pan-y;cursor:grab'
  document.body.style.background='#f5f3ed'

  // A byte under 4 changes the operation. Coordinates use quarter-unit
  // signed deltas, with 7 introducing a longer delta. Decode once on load.
  // Ordered as 8, wordmark, title, year, reverse, stone seams.
  const outlines=[
  "AAeCsgeKlwKArIesnweAsAeAgP7v6geAjL3gquab05XVjgeBWbMHgVlN52/jYweAg1j1OweApB/kB39dpT6YOL0HfzNWB38tdU5wUF4iRi5XSVBPATY+Agd/aQoHf1MvAQ1JfXynegIHgKxsB4CaMqZro2atXqRVr0WXN5wYbBZkB3+CKx4cEgd/ej8cUBRjN243cwd+sE4HfrTBLZMvnAd/ga0Tzwd/YvM1B4C0a7dyulkHgLenB4C3i6+Qrpi+oroBt84C9QeAjQeAnt25pLueAYSEKY4CB39AnAd/XulVnlynUbNiv1bggeoDAAeCwwd5XgJ/5q/ZpMK2ta2rs6UB2LoCB4C+6weAytQBhH+UaQK4N5onAZMrAp4Hfy87B385bU5lUVtDS1ApNQ9qB3+CagiqYI1ikgzMYweAiHinf6kDAFAHhlwCf7uIu5UHgLjlB4CaorGrq7Wzv6PVruGN/4/3VQeAh0zFB3+Bwwd/d10Hf2lmHTwzTEVAUkhYRF4Hf0YdB386NAEHf3pHfIJcqQIx7nAHgIh5soCyAw==",
  "AAeNIQeGqQGDlgKQpaeOwpXEcwGgdQKTeI9wkG+FaYdabV5lXVhwAXh7AqZ9mWUBiHACgnR+dHxwdnRzcm54OWQ3lwFojAJqj3WYdKKKopKrrJUBa4QCX4dvnXuLf40DAAeBN8oCgYSEgwHAgIR9gXh6egJtdnduAXpmgAd/LIF8B4C0B4EUhoaKhayAhn4CiHuBdgGAB372AoFpk3GCe317AXx+RIACfIB9hH+Eg4QBh4cCkYiIkQGGloEHgLZ+gwd/ZAd/D3Z4eH4mgHuCAn2DgYWKioaMAYAHgPh+kAJ6jnSKAX6GAwAHgUyAAoGEhIMBxICFfQKDe3x7cXl2cwF+dgKIYo1lAQeAhoGXvoCKAnyJd4UBfoQCf4WFgwEHgISBhH2BeHt6AnV4e3QBCwd+5nd2dnwCa39rggF4hXmKEQeBFAJ2kW+LAX6GAwAHgYSAAoGEhIMB+oCGewKBfH58dnp6dn5ZgVkBtn8CkoGSfLF3n1mLcIVuhWl+aXpdZ2htb2d3AV55bH4Hf1iAfIJ9hoKEAomHg4sBgAeBEgJ9ineGAX6GAwAHgaqAAoGEhIMBxICFfQKEe3t7cXl2cwF+dgKIYo1lAQeAhoGXvICMAnyJd4UBfoQCf4WFgwEHgISBhH2BeHt6AnV4e3QBCwd+5nd2dnwCa39rggF4hXmKEQeBFAJ2kW+LAX6GAwAHgYSAAoGGhoEB8oCGfYB4And4fHQBgBCBf46Aj5eZqo+YAp20vIcBoH8ClX+JbwF/egJyd3V0WElbSAGAfgKtcZZXAYdqAoJvfG95bHFya25meQFkegIcfhyBAXyCfYaChAKJh4OLAYAHgRACfot2hwF+hgMAB4FYB38kAoKOjHiJdIVyiV2WZQGQdQKNe4+BAYGDgAeBJAJ9ineGAX+EAn+Eg4MBhIL0gIV9gHgCd3h9dAF/B37cAo99j4aekomjAYaQiJQChY2MfwGFen8iAn10c34BB37sgAJ4gXuFAXyIgNwDAAd3ykQCgY2GiwGLjgKfmaaOAYJ/Aod4g3aMWGxcAXZ0AnV2cX1ufnCIbI1/mAMAB4QjXgGAB4C0gYQCk5mefJJ6iG8BiWgCjDhcQnh1dXludWqCAX6DAwAHgy2AAYAHgKaBgQKegp58lnaGaYtLZlEBcW4CdXZzfG98b4EBf4MDAAd7JgeA0AGDgvqAgXxBB39afYREB4CkAwAHgy6AAYOC+oCBfEEHf1p9hEQHgKQDAAd6VpgCf7CmnQGShwKShJJ7kXmJcIdxfW99c3d1AXBxAlxqWHRvk4CaAw==",
  "AAeQ7geIKQKAk4STAYuaApeqr4yRhJGAmoGYeJ51lGaZXX9VAX1kAnhTW2UBaHMCbnpsfmN+ZYhgi2uaZ6OBqwMAB4QAwgKAiYWJlJ2khqmIqXaeeJBnjWh6ZntwdHQBbHECVm5WbGtzf2gBhHIChnaKfAGOfAKgfYudAYeSAoOKh4eOiZB7hn2DeoZqb3BeZlSDW39hlHKLeZF7k4STAYeSi4wCnZeji5aIlI2Vj32aAXuMAnmKdIMBcIICYoByZQF5bnhwAnl0cn4Bd4ACbYR/lAMAB4DXgAKAiISIlJ6khqqJqnaed5Fmimp8aHxxdnUBb3JudQJYclxra3KDaAGDdgKGdot7AZB9Ap9/ip0Bh5ICg4qJh46HjnoBh3oCiGpvbwF0dgJeb1qDXoBkknKLeZB8jICMgIyEjJGfoo0BnIsCl4mVjZWRfJoBe4oCeYl1hAFwggJigXNmAXhud24CeXRzfmx9eJEBfooDAAd3s7ABg4TOgYR9gH4CfHl6ewF9eoFKqH8CsoKhWwGJbgKGbn9ufWZubnFybXoBbHsHf35/fYJ+hAKGhoSIAYAHgMQCfIl6hwMAB4C9gAGEha6Ag32AfAJ1enl2AX94AoZqimwB4ICCgZGtgIp2igJ/hISDAdSAg32AegJ3enx4AS0HfzYCfXl6fHB+cIIBfIN7hjEHgMYCeox0iAF+hAMAB4DgB38oAYG4g4MCiICDdwGHbIZyAo5iooQBgQeA0gJ9iHmGAYCEhYPKgIN7Anp5fHcBgAd/MIF+loGMhwKTlIacg4uKggGDfYBCfXoCfHx6gAEHfz6BAneFgYoDAAeA7weA2AGDhcx/gnx3cn8ugn+SgIKDApmom6eJiYuGkYmTgI+AjHcBgnx/fAJ2enh3AUkxjXkCp2+DVgF9bAJ7c3V3c3RuewFufAd/dn98gn+EAoeHgokBgAeAwgJ+iHmGAYCCAwAHgfOAAYKErIGEfQKBfX19cXh4cAF9bIAHf2iDgAeAgAeAxIeHApOFk3qEfIB6fx2CHYR1iXcBf3x9fliAe4KBhgKOiIiOAYWWfweAhw0Hf093eAJhfWGBAX2Cf4QCiIiDigGAB4Cufo4CfYp3hgF/hAMAB4E7gAGDhc6Ag32AfAJ5enx4AYBHqIACsoKhWwGKbAKFb39vfWZubnFybXoBbHsHf35/fIJ/hAKGhoOIAYEHgMQCfIl6hwMAB4C9gAGChLCBg31/e3x9AnV7fXWFaItqAeGAAoqWiJgBgIp2igJ/hISDAdSAg31/egJ2eXx1AS4HfzoCfnl6fXB9cIIBe4N8hjAHgMgCeYt1hwF/hAMAB305B39qAoG/oLcBjpICiYqNhJCFjniPdYZuAYZmAoUzWD93c3N2b3Zth3iEeodsnYGkAwAHfJg2AYD+g4QCkpWaeox7h3QBh2wCiFFpV3l2dnpueGyCAX2CAwAHgouAAYH4ApyEm3mQd4VuiFBfXQFweF5/foIDAAeDL4ABgQeAgAKSl5x5jHuHdQGIagKHUGdYeHZ1em96bYIBf4IDAAd67weAlAHdgFEHf4QCaL1qvwMAB4W6gAHdgFEHf4R9hFX4Aw==",
  "AAeRHweJ6wKpgqh+AYBwSYB+fgKFd4l7lXSQbgGGdAKCc3xze3d4enh7dn8BboICZIyAn4mCiX+DfX98gWyTfQGKggKOinuRfIp3hwFyigJhkH2hAwAHgIlGAn+ajZaLjpJ/jIGKeQGLcwKSVW5VeXR0e3Z9doEBdIQCbI9+mgF/kgMAB4CKugKpgql+AX9wSH9/fwKGdot5mnSNZwGCdHxuAnp3d3oBbnxwggJljYCeiYKKfwGCdAKFapeGjoh9kXyJeYcBcot0iAJpj36cAwAHgIkMAYCOvYICWqt5uQGUgQKGRqdTAYBwMYB+ggMAB38BugJ9mI6SioaKegGHeAKLXXRdAXh3Anh9eIMBeYcCeJKClAM=",
  "AAeIpAeHTQKAjYiJh4aIgwGQgQKXfYZpAYB0An51eXl5end9ZHtzmAF+jgMAB4F6cAGJkIEHgOYCfol5hwGAhISCyoCEfoF8Anp6fXgBfwd/fIJ8Ao9rmoKNg4aMAYKIgAeAhgJ7h3yHAYKDAqaCpn8BhH+Be3l2An5kgGQBgFSAaH9sAnRZV3xwf3CFZoxwmAF/G3t5en5EgH2FAwAHe74HgQYCgIWFgQGygIR+gXoCdXl3dwF+dpBSg37sgIKCk7KAinWOgoWEgdqAhX6AegJ3eHl2ASIHfxp3dwJufm6DAXqEfoQlB4DiAnmMc4gBfoQDAAeB0gd/RgGBgpWCgIiAwoCqgJgCgIuEi5Ohpn2Rf494kXeFbgF+fAJzi2+DdYB6dgF/doAHf26wf4J7fntQf39MfX18hQJzp1mLAW6EAnqAfYQDAAeK7IABgYOVgYCIgMKAqoCYg5KGjAKUmaB9kX+PeJF3hW4Bfnx8ggJ0jHCAdn97dwF/doAHf26wf4J7fntQf39MfX17hQJ0p1mLAW6EAnqAfYQDAAdzfeYB54ACaDplOwF9gU8HgIoDAAeA6xgBiJCAB4CeAn6IeoYBgYWEgc6Ag3wCe3l5eQGAB398AoVzjH+FgYSFiZWWgQGOfQKHfIR5hXeAdYBydnZwdGyEYop2nwF/ZX17eHpEgH2FAwAHggQHgJYBhJACkpedhaWIpXibe5FrjG18aX5zd3UBb3FyeAJfdGFwaW+LZ45uloaLhYWKAYeOAoWZmIQBin4Ch32DeoVwdnIBc3UCZnNigV9+Y49uinmUe5OHk4WKiIiel6SKAZqOApGMfZUBfIoCeYl1g2KGc2QBenJ4cAJ5dnR+b312jwF+igMAB4IASAKAppaekpabiJWHl3+2f59Vh3OFcQGEYHtgeWwCZFFJfGl/aYVjiW2WaZ6ApgMAB4N+gAKBkYSRAYuaAqGtuH+agJh1mHSIZ4N3e3sBeoUCZpxadwFweAJ0d3lzeXN+c7CAqm2Jeod3iHWAc39qb3Fob2J/WX1flVeggLUDAAeBIyIBiZCAB4CeAn6HeoUBf4SEhMqAhX6AfHh0fwd/eIpzApRwlY+Gh4GJAYAHgIQCfoh6hgGAhISCyoAChICBfAF2cIAHf3qNcQKTc5OOhYWCh4LFfsUBeIyAhIWCyoCDfoB8eXR/SoBSgGgCgWFobAFweWx9AnCAcoZpjHOXe3F1dXZ3dHxzfXOBXIVsoAF+fgKCcnt0AXl7RIACfIGAhAMAB4Ff3gGDnoeWApSlqYuShZJ/mH+Wdpd1imiDd3x5AXqEAmadWngBcnkCc3d4c3hzfnGygatqAY9xAodzf3F8am1zZ3JjgFl/YZZaoIGyAwAHgMuAAn+4raCNiI+EkoWSf5h/lnaXdYpognh9eAF7ggJmn1l4AXJ5AnN3eHN4c35xsoGraQGPcgKHc39xfGptdGdxY4BZf2GVWqGAsgMAB3bMIgGJkIAHgKB4jIGFhIHKgIR8f3wCent+eQF/B39aAoB6e3wBe31EgHyFAwAHgqrEAn+4mLIBjY8Ci4eNeox3hHEBhWwChj9nRQF0bgJ1dXGFAXiGAm6dgqMDAAeAjjwBgoQCiIWFiQG4B4CkhIgCkIiRe4V+gnsBpRam7IaFApGFj3gBhHi4B39cAoV3iXsBgnx+fFJ/fYOBhIKCAouEhIoBgIhf9lUHf3Z8eAJ4e3WCeYJ+hwFaB4CIfYMCbEJvQYF3iXsBgnx9eyaAfIUDAAeBhYABgoQCiYaFigG5B4Cmg4QCj4iSewGHd6MYg4Si5oeHApKFj3gBhHq3B39cAoV2inoBgnx9ewJof2qCAX+Gg4MCioODigGAjGHufoRSB39uAnh7doJ6gX2GAVcHgI5aB3+CAoJ2iXoBf3okf32FAwAHgWrAAoGShJEBkH4Cm3yMZwGDbn5oAn1wdXV5e3eCAXWGeYgCc5mAnQMAB4KCgAJ/k4aQAZR9Ap15h2MBgXACgHN8c3xzdXl3fHeDAXWJAnCagqADAAeAzIACf5OGkAGUfQKdeYZjAYJwfGYCfHN1eXd8d4MBdYkCcJqCoAM=",
  "AAeHEAeAzAEHggQHgQAHgVQgB4CAB39cAAd+LAeBBAEMB4EwB4DEB4HwB35UB4GMB3wMB4C0B39wB32gB4JIB39AB4MkB37wAAd4BAeA4AEHgpAHgPAAB31sB4MUAQeDJAd/TAAHfOAHg4ABB4Ps7AeB8AeDEBgHgIgA6Ad/eAEHgmAHf0gHgLwHgUAAB39EB37AAQeCBAd9dAd8YAd+LAd9rAeBnCDsAAeCtAd9+AH0B31oAAeDLAeEbAEHgzQoB4FQB32MB37MB31IB3swDAAHhLQHhaABB4OYB4GwPAeCdADEB32MAQeC6Ad+bMgHfkgHfaAHfmgHfOgHgMAAB4UwB4KQAQeDyAeBlAAHfIAHfLQBB4OAB364AAd6IDABB4E8B31sB37MB33UB34U6Ad/gAd9yAAHfhgHhJgBB4EQB36QB4FYB38QAAeB7BgBB4EYB34wAJwHg/wBB4DkjAeBgKgHgkAHf4Q="
].map(encoded=>{
    const bytes=atob(encoded), points=[]
    let i=0,x=0,y=0,op
    const read=()=>bytes.charCodeAt(i++)
    function delta(){
      let b=read()
      return (b===7?(read()-128)*256+read():b-128)/4
    }
    while(i<bytes.length) {
      if(bytes.charCodeAt(i)<4)op=read()
      points.push(op)
      if(op!==3)points.push(x+=delta(),y+=delta())
      if(op===2)points.push(x+=delta(),y+=delta())
    }
    return points
  })
  // Neutral noise tiles. Stretch one along the brushed grain. No texture files.
  function tile(width,height) {
    const c=surface(),p=c.getContext('2d')
    c.width=width;c.height=height
    const pixels=p.createImageData(width,height)
    let seed=2027
    for(let i=0;i<pixels.data.length;i+=4){
      seed=(1664525*seed+1013904223)>>>0
      pixels.data.fill(seed>>>24,i,i+3)
      pixels.data[i+3]=255
    }
    // Occasional paired light and shadow pits break up the basalt grain.
    if(width>100)for(let i=0;i<270;i++){
      seed=(1664525*seed+1013904223)>>>0
      let j=(seed%(width*(height-1)))*4
      pixels.data.fill(0,j,j+3)
      j+=4*width
      pixels.data.fill(255,j,j+3)
    }
    p.putImageData(pixels,0,0)
    return ctx.createPattern(c,'repeat')
  }
  const stone=tile(239,197), grain=tile(73,247)
  const corners=[]
  for(let n=0;n<4;n++)for(let j=0;j<=12;j++) {
    const a=(n-1+j/12)*PI/2
    corners.push([(n<2?1508:92)+50*cos(a),(n%3?888:102)+50*sin(a)])
  }
  // Integral of the original speed ramp, mirrored for a seamless ten seconds.
  function yaw(t){
    if(t>5)return 360-yaw(10-t)
    const fast=180/2.75,slow=(180-fast*2.25)/2.75
    if(t<=1.95)return slow*t
    if(t>=3.55)return 180-fast*(5-t)
    const u=(t-1.95)/1.6
    return slow*t+(fast-slow)*1.6*u**4*(2.5-3*u+u*u)
  }
  function gradient(g,stops) {
    for(let i=0;i<stops.length;i+=2)g.addColorStop(stops[i],'#'+stops[i+1])
    return g
  }
  function fill(p,color,alpha=1){
    ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.fill(p,'evenodd')
    ctx.globalAlpha=1
  }
  function stroke(p,color,width){
    ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke(p)
  }
  function polygon(points){
    let p=new Path2D()
    for(let v of points)p.lineTo(...v)
    p.closePath()
    return p
  }
  // The projected body is convex. Fill one opaque silhouette underneath
  // the face and edge so antialiasing their shared seam can't expose the background.
  function body(points){
    points.sort((a,b)=>a[0]-b[0]||a[1]-b[1])
    function half(){
      const chain=[]
      for(const p of points){
        while(chain.length>1){
          const i=chain.length,a=chain[i-2],b=chain[i-1]
          if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break
          chain.pop()
        }
        chain.push(p)
      }
      chain.pop()
      return chain
    }
    const lower=half()
    points.reverse()
    return polygon(lower.concat(half()))
  }
  function frame(t){
    const a=PI*t/5,y=rad*yaw(t),x=rad*(1.3+1.6*sin(a+.2)),r=rad*(-1.4*cos(a)+.75*sin(a))
    const C=cos(y),S=sin(y),cs=cos(x),sn=sin(x),cr=cos(r),sr=sin(r)
    const front=C>=0
    let sign=front?1:-1
    const lift=sin(2*a-.35),scale=canvas.width/1820
    ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2)
    ctx.lineJoin='round'
    const area=new Path2D()
    area.rect(-920,-700,1840,1400)
    // Two scales of shadow keep the near edge grounded as it swings forward.
    fill(area,gradient(ctx.createRadialGradient(-412,-352,10,-412,-352,1640),[0,'fffefa',.53,'f7f6f2',1,'e7e4de']))
    const facing=abs(C),tilt=sign*S
    function pool(offset,size,spread,alpha){
      ctx.save()
      ctx.translate(offset,502-5*lift);ctx.scale(size,spread)
      ctx.fillStyle=gradient(ctx.createRadialGradient(0,0,0,0,0,645),[0,'231e19',.36,'30291f8c',.7,'39302321',1,'39302300'])
      ctx.globalAlpha=alpha
      ctx.fillRect(-660,-660,1320,1320);ctx.restore()
    }
    pool(48+26*tilt*facing,.47+.72*facing,.185+.02*lift,.106)
    pool(18-350*tilt*facing,.18+.61*facing,.077+.012*lift,.1-.026*lift)

    // Project every curve and the solid perimeter through the same camera.
    function project(u,v,z=13.5){
      u=(u-800)*sign;v-=500;z*=sign
      const X=u*cr-v*sr,Y=u*sr+v*cr,Z=z*C-X*S
      const f=3537/(3537-Y*sn-Z*cs)
      return [(X*C+z*S)*f,(Y*cs-Z*sn-3.37-23.58*lift)*f]
    }
    function path(id,z) {
      let arr=outlines[id],p=new Path2D(),i=0
      const pt=()=>project(arr[i++],arr[i++],z)
      while(i<arr.length){
        const op=arr[i++]
        if(op===0)p.moveTo(...pt())
        if(op===1)p.lineTo(...pt())
        if(op===2)p.quadraticCurveTo(...pt(),...pt())
        if(op===3)p.closePath()
      }
      return p
    }
    function ring(z){return corners.map(([u,v])=>project(u,v,z))}
    const near=ring(13.5),far=ring(-13.5),face=polygon(near)
    // Near profile the far-side relief can peek beyond the outline.
    // Paint it first, so opaque stone always hides the parts behind it.
    if(facing<.004 || !front && facing<.10){
      const old=sign
      sign=1
      for(let i=0;i<4;i++){
        const id=S>0?3-i:i,depth=[11,5,5,3][id]
        for(let j=0;j<depth;j++)
          stroke(path(id,14+j),id===2?'#bf8d57':'#818287',1.35+1.95/scale)
      }
      sign=old
    }
    // Draw all visible wall panels in one fill to avoid seams at the corners.
    const walls=new Path2D()
    fill(body(near.concat(far)),'#202023')
    for(let j=0;j<near.length;j++){
      const k=(j+1)%near.length
      const [u,v]=near[j],dx=near[k][0]-u,dy=near[k][1]-v
      if(dx*(far[j][1]-v)-dy*(far[j][0]-u)>=0)continue
      walls.addPath(polygon([near[j],near[k],far[k],far[j]]))
    }
    function spine(){
      const edgeX=tilt>0?42:1558
      // Reflect along the local normal of the side, even when the card rolls.
      const [ex,ey]=project(edgeX,500,0),[ax,ay]=project(edgeX,501,0),[bx,by]=project(edgeX,500,13.5*sign)
      const vx=ay-ey,vy=ex-ax,len=((bx-ex)*vx+(by-ey)*vy)/(vx*vx+vy*vy)
      ctx.fillStyle=gradient(ctx.createLinearGradient(ex-len*vx,ey-len*vy,ex+len*vx,ey+len*vy),
        [0,'606061',.06,'343437',.13,'202023',.46,'303034',.83,'1e1e20',.94,'464649',1,'69696a'])
      ctx.fill(walls)
      // A soft reflection follows the uninterrupted graphite edge.
      if(abs(S)>.22){
        ctx.save();ctx.clip(walls)
        fill(walls,gradient(ctx.createLinearGradient(...project(edgeX,52,0),...project(edgeX,938,0)),[0,'0004',.21,'ffffff22',.5,'fff0',1,'0004']))
        ctx.restore()
      }
    }
    // The near wall occludes even the raised metal at grazing angles.
    if(facing<.004)return spine()
    if(facing>=.12)spine()
    const linear=(a,b,stops)=>gradient(ctx.createLinearGradient(...a,...b),stops)
    fill(face,linear(near[39],near[13],[0,'1c1c1e',.32,'121213',.65,'0e0e0f',1,'161617']))
    function texture(p,pattern,w,h,alpha){
      const [u,v]=project(800,500),[l,m]=project(801,500),[b,d]=project(800,501)
      pattern.setTransform(new DOMMatrix([(l-u)*w,(m-v-.04)*w,(b-u)*h,(d-v)*h,u,v]))
      fill(p,pattern,alpha)
    }
    texture(face,stone,7.9,5.6,.023)
    texture(face,stone,2.3,1.7,.026)
    const seam=path(5),foreshorten=Math.sqrt(facing)
    ctx.save();ctx.clip(face)
    stroke(seam,'#05050974',8*foreshorten)
    stroke(seam,'#070708ce',3.5*foreshorten)
    ctx.translate((.8-2*tilt)*facing,2.2)
    stroke(seam,'#41414476',3.45*foreshorten)
    stroke(seam,'#5b5b5c5e',1.35*foreshorten)
    ctx.restore()
    // A continuous, restrained chamfer. Neither edge floats off the face.
    ctx.save();ctx.clip(face)
    stroke(face,linear(project(310,60),project(1330,900),[0,'ffffff47',.23,'95959a50',.54,'22222677',.85,'dddddf30',1,'0009']),4)
    ctx.restore()

    // Orthogonal light bands in face space, corrected for foreshortening.
    function ramp(u,v,dx,dy,stops,z=13.5){
      const [cx,cy]=project(u,v,z),[nx,ny]=project(u-dy,v+dx,z),[tx,ty]=project(u+dx,v+dy,z)
      const X=ny-cy,Y=cx-nx,k=(X*(tx-cx)+Y*(ty-cy))/(X*X+Y*Y)/2
      return gradient(ctx.createLinearGradient(cx-k*X,cy-k*Y,cx+k*X,cy+k*Y),stops)
    }
    // Rotating material-space reflections. Each finish has its own roughness.
    const travel=front?min(2550,-1216+6510*abs(S)):max(-850,min(2450,805-2880*S))
    const strength=facing*(front&&t>5?.78:1)*max(0,min(1,((front?.54:.65)-abs(S))*9))
    const wash=ramp(travel,500,1020,370,[0,'fff0',.29,'ffffff39',.5,'fff',.74,'ffffff27',1,'fff0'])
    fill(face,wash,(front?.077:.096)*strength)
    ctx.save();ctx.clip(face)
    ctx.globalAlpha=strength;stroke(seam,ramp(travel,500,730,270,[0,'fff0',.5,'fff0cf39',1,'fff0']),1.7*foreshorten)
    ctx.restore()
    const silver=[0,'98999f',.11,'bfc0c3',.19,'999ba0',.27,'bdbec0',.36,'eaeae8',.44,'fffefa',.48,'fff',.54,'f8f8f8',.61,'e3e4e5',.73,'adafb3',.806,'999ba0',.91,'d7d7d6',1,'eee']
    const letters=[0,'c5c5ca',.1,'fcfbf8',.18,'b1b2b5',.32,'e8e8e7',.43,'fff',.54,'cdcdd0',.62,'a9aaad',.72,'fffefb',.86,'cdced0',1,'efefed']
    const gold=[0,'dcb177',.09,'ffefcb',.17,'bf925d',.25,'f2ce95',.33,'fff2c9',.41,'dfb171',.5,'9a6c3f',.58,'dfaf70',.66,'fff4d9',.73,'f2cf91',.84,'b5824a',.93,'f7d599',1,'fff1ca']
    const shift=tilt*(1.34-.93*tilt*tilt)
    for(let i=front?0:4;i<(front?4:5);i++){
      const id=front&&tilt>.99?3-i:i
      const [u,v,w,h,depth]=[[458,500,726,-444,11],[1152,410,435,295,5],[1155,539,306,310,5],[1154,617,149,65,3],[800,500,580,380,3]][id]
      const z=13.5+depth,p=path(id,z),base=path(id,13.5),isGold=id===2
      const distance=depth*abs(S)
      ctx.save()
      ctx.translate((.22-.3*tilt)*depth*facing,.56*depth)
      ctx.shadowColor='#000e';ctx.shadowBlur=scale*(id?3:8)
      fill(base,'#0c0c0ec9')
      ctx.restore()
      const side=ramp(u,v+110*tilt*(id?.14:1),42,id?112:868,isGold?[0,'593513',.43,'c39250',.61,'7a502d',1,'e8c083']:[0,'68696c',.17,'b3b5b9',.36,'5c5d61',.51,'b4b4b4',.79,'535458',1,'949599'])
      const steps=max(1,Math.ceil(distance*min(scale,1.6)))
      for(let j=0;j<steps;j++){
        const edge=facing<.16?path(id,13.5+depth*(j+.5)/steps):j?path(id,13.5+depth*j/steps):base
        fill(edge,side)
        if(facing<.16)stroke(edge,side,1.32*distance/steps+1.95/scale)
      }
      // At a grazing angle only the metal's side catches the light.
      if(facing<.012)continue
      const dx=id?shift*182:shift*294
      fill(p,ramp(u+dx,v,w*(1+.12*tilt),h+(id?24:82)*tilt,id?(isGold?gold:letters):silver,z))
      texture(p,grain,20,1.55,id?.028:.058)
      const goldFlash=isGold&&ramp(travel,500,540,190,[0,'ffdb8400',.34,'ffdb8455',.5,'fff6d7',.62,'ffe4ae70',1,'ffdb8400'])
      fill(p,isGold?goldFlash:wash,strength*(isGold?.69:id?.41:.33))
      // Two opposing light directions model the polished bevel and inner lip.
      if(id){
        stroke(p,ramp(u,v,11,id===3?37:75,[0,isGold?'fff0c5':'fff',.44,isGold?'f7dbab':'ededec',1,isGold?'613812':'454549'],z),(id===3?.75:1.6)*foreshorten)
      }else{
        ctx.save();ctx.clip(p,'evenodd')
        const inverse=new Path2D(area);inverse.addPath(p)
        const rim=ramp(u+dx,v,380,660,[0,'fff',.23,'ffffff92',.42,'fff',.56,'f1eedaa1',.7,'fff',1,'fff7'])
        for(let j=1;j<=4;j++){
          const k=j*1.66,ox=k*(.68-1.4*tilt)*foreshorten
          ctx.save();ctx.translate(-ox,-k);fill(inverse,'#101217',.2)
          ctx.translate(ox*2,k*2);fill(inverse,rim,.58);ctx.restore()
        }
        stroke(p,rim,1.55*foreshorten)
        ctx.restore()
      }
    }
    if(facing<.12)spine()
  }
  let start,grab,phase=0,released
  function setup(){
    const width=max(4,Math.floor(min(innerWidth,innerHeight*4/3)*devicePixelRatio/4)*4)
    canvas.style.width=width/devicePixelRatio+"px"
    canvas.width=width;canvas.height=width*.75
    frame(0)
    // The preview stays face-on no matter when the collector's viewer takes its snapshot.
    const preview=canvas.cloneNode()
    preview.getContext('2d').drawImage(canvas,0,0)
    window.rendered=preview
    if(phase)frame(phase)
  }
  function draw(ms){
    if(start===undefined)start=ms
    if(grab===undefined){
      const d=released===undefined?0:max(0,(ms-released)/1000)
      phase=(max(0,ms-start)/1000-(released===undefined?0:.32*(1-Math.exp(-d/.32))))%10
      frame(phase)
    }
    requestAnimationFrame(draw)
  }
  // Direct rotation. Invert the smooth yaw function to rejoin the same orbit.
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    grab=[e.clientX,yaw(phase)]
    canvas.style.cursor='grabbing'
  }
  canvas.onpointermove=e=>{
    if(!grab||!e.isPrimary)return
    const angle=(grab[1]+(e.clientX-grab[0])*240/canvas.clientWidth%360+360)%360
    let l=0,h=10
    for(let i=0;i<22;i++){
      phase=(l+h)/2
      if(yaw(phase)<angle)l=phase
      else h=phase
    }
    frame(phase)
  }
  canvas.onlostpointercapture=()=>{
    grab=undefined
    canvas.style.cursor='grab'
    released=performance.now()
    start=released-phase*1000
  }
  setup()
  addEventListener('resize',setup)
  requestAnimationFrame(draw)
})()
