import React from 'react';
import hexagonImg from '../../../../assets/hexagonImg.svg';
const WhyCircleFunds = () => {
  return (
    <div className='bg-white pt-[120px]'>
      <div className='container'>
        <div className='flex items-center justify-start gap-[7px]'>
          <img src={hexagonImg} alt='' className='h-[32px] w-[32px]' />
          <div className='text-[#624686]'>Why circle funds?</div>
        </div>
        <h3 className='text-[56px] leading-[72px] text-primary-200'>We’ve got you guys covered!</h3>
      </div>
    </div>
  );
};

export default WhyCircleFunds;
