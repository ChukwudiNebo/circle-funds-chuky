import React from 'react';
import peopleImg from '../../../../assets/people.svg'
import QrCode from '../qr-code-component/QrCode';
const Hero = () => {
  return (
    <div className='mt-[132px]'>
      <div className='w-[40%] text-center mx-auto leading-[72px] text-[80px]'>
        {' '}
        The best way to <span className='text-[#ddedbe]'>save together </span>
      </div>
      <div className='text-center mt-[16px] text-[20px] leading-[24px]'>
        Start saving with your tribe today!
      </div>
      <div><QrCode /></div>
      {/* <div className='text-center mt-[56px]'>
        <img
          src={qrCode}
          alt='qr code'
          className='w-[116px] h-[116px] mx-auto'
        />
        <div className='text-base mt-[19px]'>Scan to download</div>
      </div> */}
      {/* <div> */}
        <img
          src={peopleImg}
          alt='cf-img'
          className='w-full h-full'
        />
      {/* </div> */}
    </div>
  );
};

export default Hero;
