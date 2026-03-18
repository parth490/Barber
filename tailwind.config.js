/*** @type {import('tailwindcss').Config} ***/
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily:{ 
         'open-sans': ['Open Sans', 'sans-serif'],
      },
       screens: {
        'xs': '450px',  
        'smx': '550px',  
      },
      colors:{
        'primary':'#00FF66',
        'secondary':'#252525', 
        'dark-black':'#101010',
        'light-gray':'#B3B3B3',  
      }, 
      fontSize:{
        '66':['66px','76px'],
        '56':['56px','66px'],
        '50':['50px','61px'],
        '46':['46px','61px'],
        '40':['40px','52px'],
        '36':['36px','46px'],
        '34':['34px','44px'],
        '32':['32px','40px'],
        '30':['30px','40px'],
        '28':['28px','36px'],
        '26':['26px','36px'],
        '24':['24px','32px'],
        '22':['22px','30px'],
        '20':['20px','28px'],
        '18':['18px','26px'],
        '16':['16px','24px'],
        '14':['14px','22px'],
        '13':['13px','17px'], 
        '12':['12px','14px'],
      },
      boxShadow: {
        soft: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
      },
    },
  },
  plugins: [
    require('tailwindcss-rtl'),
  ],
}