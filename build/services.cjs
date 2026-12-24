const {guides}=require('./generate.cjs')

const answers=require('./answers.cjs')
for(const g of guides)if(answers[g.id])g.summary=answers[g.id]

module.exports=[
 {
  slug:'portal', name:'vnPortal', description:'Cổng thông tin điện tử',
  zaloGroup:'https://zalo.me/g/9lh4w9ypd7lwdhdsanmh',
  image:'assets/portal.svg', guides, featured:[235,241,378,257,267],
  document:'IT4.vnPortal.HDSD.Huong dan su dung.v4.0.0_ChinhQuyen.docx',
  videos:'videos', storage:'vnportal-saved'
 }
]
