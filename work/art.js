const icon=(name,size=18)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[name]+'</svg>';
const colors=['#327ad8','#2461ce','#8b4ecc','#2077b0'];
function logo(l,size=48){
  const c=[['#80bcff','#397ee4','#2657b3'],['#64a5e8','#1d62af','#044282'],['#ba82eb','#9046ca','#662c96']][l];
  const shape=l===3?'<g id="snake"><path fill="#3479ac" d="M32 3C18 3 18 8 18 15v6h15v2H13C5 23 3 28 3 36s3 11 9 11h5v-6c0-6 5-10 11-10h9c5 0 9-3 9-9V13C46 6 43 3 32 3"/><circle cx="25" cy="11" r="2.6" fill="white"/></g><g transform="rotate(180 32 32)"><path fill="#ffcd3e" d="M32 3C18 3 18 8 18 15v6h15v2H13C5 23 3 28 3 36s3 11 9 11h5v-6c0-6 5-10 11-10h9c5 0 9-3 9-9V13C46 6 43 3 32 3"/><circle cx="25" cy="11" r="2.6" fill="white"/></g>':
    '<path fill="'+c[0]+'" d="M29 2Q32 0.4 35 2L57 14.7Q60 17 60 20V44Q60 48 57 49.5L35 62Q32 64 29 62L7 49.5Q4 48 4 44V20Q4 17 7 14.7Z"/><path fill="'+c[2]+'" d="M5 48L32 32L59 48L35 62Q32 64 29 62Z"/><path fill="'+c[1]+'" d="M59 16.6L32 32L59 48Q60 46.8 60 44V20Q60 18 59 16.6"/><path fill="none" stroke="white" stroke-width="8" d="M44 24.8A14.3 14.3 0 1 0 44 39.2"/>'+(l===1?'<path d="M38 32h8m2 0h8M42 28v8m10-8v8" stroke="white" stroke-width="2.3"/>':l===2?'<path d="M41 30h12m-13 5h12m-7-9-2.5 13m8-13L48 39" stroke="white" stroke-width="2.3"/>':'');
  return '<svg class="langLogo" width="'+size+'" height="'+size+'" viewBox="0 0 64 64" aria-hidden="true">'+shape+'</svg>';
}
const palette={K:'#202541',N:'#172e62',B:'#3467ea',D:'#264bb7',b:'#6bb5ff',s:'#bce7ff',W:'#ffffff',G:'#50b640',g:'#9ddd43',T:'#277358',R:'#e55148',r:'#ff806a',O:'#ff952e',H:'#b85419',Y:'#ffd33a',y:'#fff18a',F:'#fff4d6',a:'#984c2d',w:'#ca702b',p:'#ff9b8b',Z:'#773927',P:'#9b7aea'};
const grids={
 island:[
 '..............GGGG.....',
 '.......TTTT.GGggggGT...',
 '......TGGggGggGTTTGG...',
 '.....TGgggggGTT...TTG..',
 '....TGGT.TgGgGGGT...T..',
 '....GT..TGGwTgggGT.....',
 '.......TGGTwZTGGgGT....',
 '.......TGT.wwZ.TGGT....',
 '.......TT..ZwZ..TT.....',
 '............wwZ........',
 '....ggGG....wwZ.G......',
 '...GgggG...ZwwZggGG....',
 '...TTGggG.GwwZggGTT....',
 '....gggggggggggggG.....',
 '...GYYYyyyyYYYYYYYG....',
 '..YyyYYYYYYYYYOOOOOY...',
 'bbWsOOOOOOOOOOOOOOWsbb.',
 '.BBbbssWWWWWWWssbbbBB..',
 '....BBBbbbbbbbbBBB.....',
 '.......BBBBBBBB........'],
 cat:[
 '..KK.........KK..',
 '..KOK.......KOK..',
 '..KpOKKKKKKKOpK..',
 '..KpOOOWWWOOOpK..',
 '.KOOOOOWWWOOOWWK.',
 '.KOOWWWWWWWWWWWK.',
 'KWWWWWWWWWWWWWWWK',
 'KWWWKKWWWWWKKWWWK',
 'KWWWKKWWKWWKKWWWK',
 'KWppWWKWKWKWWppWK',
 '.KWWWWWKWKWWWWWK.',
 '..KKFFFFFFFFFKK..',
 '...KBBBBBBBBBK...',
 '..KWKDDDDDDDKWK..',
 '.KWWWKKKKKKKWWWK.'],
 flame:['......R......','.....RrR.....','.....RORR....','...R.ROORR...','...RROOOOR.R.','..RROOYOOORR.','.RROOOYOOOOR.','.ROOOYYYOORR.','ROOOYYYYYOORR','ROOYYyYYYOOOR','ROOYyyyYYYORR','.ROYyyyyYYOR.','.RROYYYYYORR.','...RROOORR...','.....RRR.....'],
 book:['..NNN........NNN..','.NWWWNN....NNWWWN.','NNWWWWWNNNNWWWWWNN','NbsWWWWWNNWWWWWsbN','NbsWsssWNNWsssWsbN','NbsWWWWWNNWWWWWsbN','NbsWsssWNNWsssWsbN','NbsWWWWWNNWWWWWsbN','NbsWWWWWNNWWWWWsbN','NbNNWWWWNNWWWWNNbN','NBBBbNNNssNNNbBBBN','NDDDBBBbNNbBBBDDDN','.NNNNNBBBBBBNNNNN.','......NNNNNN......'],
 trophy:['...KKKKKKKKKK...','...KyyyyyyyyK...','KKKKYyYYYYYOKKKK','KYKKYyYYYYYOKKYK','KYKKYyYYYYYOKKYK','KOKKYYYYYYYOKKOK','.KOKKYYYYYOKKOK.','..KKKOOOOOOKKK..','.....KOYYOK.....','......KYYK......','.....KKOOKK.....','....KYYYYYYK....','...KKKKKKKKKK...','...KaayyyyaaK...','...KZZZZZZZZK...','...KKKKKKKKKK...'],
 cal:['....KK....KK....','.KKKssKKKKssKKK.','KrrKbbKrrKbbKrrK','KrrrKKrrrrKKrrrK','KRRRRRRRRRRRRRRK','KKKKKKKKKKKKKKKK','KWWWWWWWWWWWWWWK','KWWNNWWNNWWrrWWK','KWWNNWWNNWWrrWWK','KWWWWWWWWWWWWWWK','KWWNNWWNNWWNNWWK','KWWNNWWNNWWNNWWK','KsWWWWWWWWWWWWsK','KssssssssssssssK','.KKKKKKKKKKKKKK.'],
 sparkle:['.......O.......','.......Y.......','......OYO....O.','......YYY...OYO','.....OYYY....O.','...OOYYyYOO....','.OYYYYyyyYYYO..','...OOYYyYOO....','.....OYYY......','......YYO......','..O...OYO......','.OYO...Y.......','..O....O.......'],
};
function pixel(name,w=24){
 const rows=grids[name],n=Math.max(...rows.map(r=>r.length));let paths={};
 rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(palette[v])paths[v]=(paths[v]||'')+'M'+x+' '+y+'h1v1h-1z'}));
 return '<svg aria-hidden="true" class="pixel" width="'+w+'" height="'+w+'" viewBox="0 0 '+n+' '+rows.length+'" shape-rendering="crispEdges">'+Object.keys(paths).map(k=>'<path fill="'+palette[k]+'" d="'+paths[k]+'"/>').join('')+'</svg>';
}
function chest(){
 return '<svg aria-hidden="true" viewBox="0 0 82 60" width="158" class="prize" shape-rendering="crispEdges"><ellipse fill="#f1e7cf" cx="43" cy="54" rx="33" ry="3"/><g fill="#ffc524"><path d="M10 9h2v4h3v2h-3v4h-2v-4H7v-2h3zm55-4h2v3h3v2h-3v4h-2v-4h-3V8h3zM4 33h2v2H4zm71-8h2v3h3v2h-3v3h-2v-3h-3v-2h3zM26 4h2v2h-2z"/></g><path fill="#562e29" d="M18 30v-4h-2V15h2v-3h3v-2h35v2h4v3h2v15h3v5h-2v16h-3v3H21v-2h-3V36h-2v-6z"/><path fill="#ed8728" d="M19 15h3v-3h33v2h4v3h1v10H19z"/><path fill="#ffcf32" d="M20 16h3v-3h30v2h3v3H20z"/><path fill="#863a26" d="M22 18h35v11H22z"/><path fill="#562e29" d="M24 20h32v9H24z"/><path fill="#ffbc22" d="M18 29h4v-4h4v-3h4v3h6v-4h9v3h4v-3h4v5h5v2h4v6H18z"/><path fill="#fff276" d="M21 28h5v-2h4v2h4v-2h5v-3h5v3h-4v3h6v-2h5v-4h2v5h5v2H21z"/><path fill="#ffa427" d="M19 32h43v4H19zM21 38h39v13H21z"/><path fill="#a34e27" d="M27 38h27v13H27z"/><path fill="#ed7f27" d="M29 39h23v3H29zm0 5h23v4H29z"/><path fill="#602b26" d="M19 30h43v2H19zm0 6h43v2H19zm15-3h12v11H34z"/><path fill="#ffdf3d" d="M20 32h41v2H20zm1 6h4v11h-4zm35 0h4v11h-4zm-20-4h8v8h-8z"/><path fill="#552c23" d="M38 36h4v3h-1v2h-2v-2h-1z"/><path fill="#fff9ae" d="M36 34h8v1h-8zm-14 5h2v7h-2zm35 0h2v7h-2z"/><path fill="#bb641c" d="M57 48h4v-5h8v6h3v5H57zm-46-3h8v9H9v-7h2z"/><path fill="#ffcf1c" d="M58 50h12v3H58zm4-6h6v4h-6zM12 46h5v2h2v4h-8v-4h1z"/><path fill="#fff9ac" d="M62 44h6v1h-6zm-3 6h8v1h-8zm-46-3h4v1h-4z"/></svg>';
}
