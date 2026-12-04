// Tạo mã QR (chế độ byte, mức sửa lỗi M, phiên bản 1–6: tối đa 106 byte). Đủ cho link mời.
// Trả về ma trận vuông các ô true/false, hoặc null nếu chuỗi quá dài.
function qrMatrix(text){
  const bytes = new TextEncoder().encode(text);
  // [tổng codeword, codeword sửa lỗi mỗi khối, số khối]
  const table = [[26,10,1],[44,16,1],[70,26,1],[100,18,2],[134,24,2],[172,16,4]];
  const ver = table.findIndex(([t,e,b])=>bytes.length+2<=t-e*b)+1;
  if(!ver) return null;
  const [total,ecc,blocks] = table[ver-1], dataLen = total-ecc*blocks, size = 17+4*ver;

  const bits = [], push = (v,n)=>{for(let i=n-1;i>=0;i--) bits.push(v>>>i&1)};
  push(4,4); push(bytes.length,8); bytes.forEach(b=>push(b,8));
  push(0,Math.min(4,dataLen*8-bits.length));
  while(bits.length%8) bits.push(0);
  const data = [];
  for(let i=0;i<bits.length;i+=8) data.push(parseInt(bits.slice(i,i+8).join(''),2));
  for(let pad=236;data.length<dataLen;pad^=236^17) data.push(pad);

  // Reed–Solomon trên GF(256)
  const mul = (a,b)=>{let r=0;for(let i=7;i>=0;i--){r=(r<<1)^((r>>>7)*0x11d);r^=((b>>>i)&1)*a}return r};
  const gen = Array(ecc).fill(0); gen[ecc-1]=1;
  for(let i=0,root=1;i<ecc;i++,root=mul(root,2))
    for(let j=0;j<ecc;j++){gen[j]=mul(gen[j],root); if(j+1<ecc) gen[j]^=gen[j+1]}
  const len = dataLen/blocks, parts = [];
  for(let b=0;b<blocks;b++){
    const d = data.slice(b*len,(b+1)*len), rem = Array(ecc).fill(0);
    for(const x of d){const f=x^rem.shift(); rem.push(0); gen.forEach((g,i)=>rem[i]^=mul(g,f))}
    parts.push({d,rem});
  }
  const words = [];
  for(let i=0;i<len;i++) parts.forEach(p=>words.push(p.d[i]));
  for(let i=0;i<ecc;i++) parts.forEach(p=>words.push(p.rem[i]));

  const m = Array.from({length:size},()=>Array(size).fill(false));
  const fixed = Array.from({length:size},()=>Array(size).fill(false));
  const set = (x,y,v)=>{if(x>=0&&y>=0&&x<size&&y<size){m[y][x]=!!v;fixed[y][x]=true}};
  for(let i=0;i<size;i++){set(6,i,i%2===0); set(i,6,i%2===0)}
  const square = (cx,cy,r,light)=>{
    for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++) set(cx+dx,cy+dy,!light.includes(Math.max(Math.abs(dx),Math.abs(dy))));
  };
  square(3,3,4,[2,4]); square(size-4,3,4,[2,4]); square(3,size-4,4,[2,4]);
  if(ver>1) square(size-7,size-7,2,[1]);
  // Thông tin định dạng: mức M, mặt nạ 0
  let rem = 0; for(let i=0;i<10;i++) rem=(rem<<1)^((rem>>>9)*0x537);
  const format = (rem&1023)^0x5412, f = i=>format>>>i&1;
  for(let i=0;i<=5;i++) set(8,i,f(i));
  set(8,7,f(6)); set(8,8,f(7)); set(7,8,f(8));
  for(let i=9;i<15;i++) set(14-i,8,f(i));
  for(let i=0;i<8;i++) set(size-1-i,8,f(i));
  for(let i=8;i<15;i++) set(8,size-15+i,f(i));
  set(8,size-8,1);

  // Xếp dữ liệu theo hình rắn, từ góc phải dưới
  let k = 0;
  for(let right=size-1;right>=1;right-=2){
    if(right===6) right=5;
    for(let v=0;v<size;v++){
      const y = ((right+1)&2) ? v : size-1-v;
      for(const x of [right,right-1]){
        if(fixed[y][x]) continue;
        const bit = k<words.length*8 ? words[k>>>3]>>>(7-(k&7))&1 : 0;
        k++;
        m[y][x] = !!(bit ^ ((x+y)%2===0));
      }
    }
  }
  return m;
}
function drawQR(canvas, text){
  const m = qrMatrix(text);
  canvas.hidden = !m;
  if(!m) return;
  const quiet = 4, cell = 8;
  canvas.width = canvas.height = (m.length+2*quiet)*cell;
  const g = canvas.getContext('2d');
  g.fillStyle='#fff'; g.fillRect(0,0,canvas.width,canvas.height);
  g.fillStyle='#000';
  m.forEach((row,y)=>row.forEach((on,x)=>{if(on) g.fillRect((x+quiet)*cell,(y+quiet)*cell,cell,cell)}));
}
