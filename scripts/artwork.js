// 8NAP Patron Pass 2027 • 256ART • vanilla Canvas 2D
// All holders share the approved artwork. The base material has a fixed grain.
(() => {
  const {sin,cos,abs,PI,min,max}=Math, rad=PI/180
  const surface=()=>document.createElement('canvas')
  const canvas=surface(), ctx=canvas.getContext('2d')
  document.body.appendChild(canvas)
  canvas.style.cssText='display:block;position:absolute;inset:0;margin:auto;height:auto'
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
  function frame(t){
    const a=PI*t/5,y=rad*yaw(t),x=rad*(1.3+1.6*sin(a+.2)),r=rad*(-1.4*cos(a)+.75*sin(a))
    const C=cos(y),S=sin(y),cs=cos(x),sn=sin(x),cr=cos(r),sr=sin(r)
    const front=C>=0,sign=front?1:-1,lift=sin(2*a-.35),scale=canvas.width/1820
    ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2)
    ctx.lineJoin='round'
    const area=new Path2D()
    area.rect(-920,-700,1840,1400)
    fill(area,gradient(ctx.createRadialGradient(-310,-436,0,-310,-436,1730),[0,'fcfcfa',.45,'f5f3ed',.82,'eae7e0',1,'e3dfd7']))
    ctx.save()
    ctx.translate(20+39*S,487-4*lift);ctx.scale(.42+.58*abs(C),.145)
    ctx.fillStyle=gradient(ctx.createRadialGradient(0,0,0,0,0,576),[0,'00000020',.48,'0000000d',1,'00000000'])
    ctx.fillRect(-600,-600,1200,1200);ctx.restore()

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
    // Draw all visible wall panels in one fill to avoid seams at the corners.
    const walls=new Path2D()
    fill(polygon(far),'#252528')
    for(let j=0;j<near.length;j++){
      const k=(j+1)%near.length
      const [u,v]=near[j],dx=near[k][0]-u,dy=near[k][1]-v
      if(dx*(far[j][1]-v)-dy*(far[j][0]-u)>=0)continue
      walls.addPath(polygon([near[j],near[k],far[k],far[j]]))
    }
    const edgeX=S*sign>0?42:1558
    ctx.fillStyle=gradient(ctx.createLinearGradient(...project(edgeX,500,-13.5),...project(edgeX,500,13.5)),
      [0,'414144',.1,'28282b',.78,'1e1e21',1,'343437'])
    ctx.fill(walls)
    stroke(face,'#424245',.8)
    fill(face,'#131314')
    if(abs(C)<.004)return
    function texture(p,pattern,w,h,alpha){
      const [u,v]=project(800,500),[l,m]=project(801,500),[b,d]=project(800,501)
      pattern.setTransform(new DOMMatrix([(l-u)*w,(m-v-.04)*w,(b-u)*h,(d-v)*h,u,v]))
      fill(p,pattern,alpha)
    }
    texture(face,stone,3.9,3,.025)
    texture(face,stone,1.5,1.2,.013)
    ctx.save();ctx.clip(face)
    const seam=path(5),foreshorten=Math.sqrt(abs(C))
    stroke(seam,'#07070856',7*foreshorten)
    stroke(seam,'#0c0c0ec0',3.6*foreshorten)
    ctx.translate(sign*S*0.2+.8*abs(C),2.25)
    stroke(seam,'#39393a68',4*foreshorten)
    stroke(seam,'#4242436e',1.55*foreshorten)
    ctx.restore()

    // Orthogonal light bands in face space, corrected for foreshortening.
    function ramp(u,v,dx,dy,stops,z=13.5){
      const [cx,cy]=project(u,v,z),[nx,ny]=project(u-dy,v+dx,z),[tx,ty]=project(u+dx,v+dy,z)
      const X=ny-cy,Y=cx-nx,k=(X*(tx-cx)+Y*(ty-cy))/(X*X+Y*Y)/2
      return gradient(ctx.createLinearGradient(cx-k*X,cy-k*Y,cx+k*X,cy+k*Y),stops)
    }
    const pos=front?-1216+6510*abs(S):805-2880*S
    const shine=ramp(pos,500,910,360,[0,'fff0',.28,'ffffff38',.5,'fff',.71,'ffffff40',1,'fff0'])
    const strength=abs(C)*(front&&t>5?.74:1)
    fill(face,shine,(front?.115:.09)*strength)
    const silver=[0,'a8a8a9',.18,'b1b1b2',.28,'c6c6c7',.36,'dfdfe0',.44,'fdfdfd',.49,'fff',.54,'fff',.57,'f8f8f9',.64,'d6d6d7',.7,'c1c1c2',.84,'acacad']
    const letters=[0,'bbbabc',.1,'ddd',.15,'bbb',.31,'fff',.46,'fff',.56,'c7c7c9',.67,'ededed',.75,'b9b9bb',.88,'d2d2d3',1,'aaa']
    const gold=[0,'946639',.085,'ffdfad',.175,'ac7a49',.23,'f4d6ac',.33,'ae8054',.37,'f7ddb2',.43,'9a6c3f',.53,'efc991',.62,'ffedc5',.75,'c39766',.84,'fff1c6',.92,'b08256',1,'ecce9e']
    for(let id=front?0:4;id<(front?4:5);id++){
      const [u,v,w,h,depth]=[[458,500,726,-444,11],[1152,410,435,295,5],[1155,539,306,310,5],[1154,617,149,65,3],[800,500,580,380,3]][id]
      const z=13.5+depth,p=path(id,z),base=path(id,13.5),isGold=id===2
      const distance=depth*abs(S)
      ctx.save()
      ctx.translate(id?1.2:2.5,id?2.2:4)
      ctx.shadowColor='#000b';ctx.shadowBlur=scale*(id?2.5:7)
      fill(base,'#0c0c0ec9')
      ctx.restore()
      const side=isGold?'#896136':ramp(u,v,34,id?85:700,[0,'aaa',.26,'616266',.52,'bfc0c0',.7,'78797a',1,'49494c'])
      const steps=max(1,Math.ceil(distance*min(scale,1.6)))
      for(let j=0;j<steps;j++){
        const edge=j?path(id,13.5+depth*j/steps):base
        fill(edge,side)
        if(abs(C)<.16)stroke(edge,side,1.2/scale)
      }
      fill(p,ramp(u,v,w,h,id?(isGold?gold:letters):silver,z))
      if(!id)texture(p,grain,26,1.75,.038)
      // A clipped inner bevel along both contours, including the narrow waist.
      if(id){
        stroke(p,ramp(u,v,0,id===3?35:70,[0,isGold?'fff0c5':'fff',1,isGold?'744825':'57575a'],z),(id===3?.62:1.15)*foreshorten)
      }else{
        ctx.save();ctx.clip(p,'evenodd')
        const inverse=new Path2D();inverse.rect(-920,-590,1340,1180);inverse.addPath(p)
        for(let j=1;j<=4;j++){
          const k=j*foreshorten*1.28
          ctx.save();ctx.translate(-k,-1.3*k);fill(inverse,'#111115',.165)
          ctx.translate(k*1.84,k*2.38);fill(inverse,'#fff',.41);ctx.restore()
        }
        ctx.restore()
      }
      fill(p,shine,strength*(isGold?.7:.49))
    }
  }
  let start
  function setup(){
    const width=max(4,Math.floor(min(innerWidth,innerHeight*4/3)*devicePixelRatio/4)*4)
    canvas.style.width=width/devicePixelRatio+"px"
    canvas.width=width;canvas.height=width*.75
    frame(0)
    // The preview stays face-on no matter when the collector's viewer takes its snapshot.
    const preview=canvas.cloneNode()
    preview.getContext('2d').drawImage(canvas,0,0)
    window.rendered=preview
  }
  function draw(ms){
    if(start===undefined)start=ms
    frame((ms-start)%10000/1000)
    requestAnimationFrame(draw)
  }
  setup()
  addEventListener('resize',setup)
  requestAnimationFrame(draw)
})()
