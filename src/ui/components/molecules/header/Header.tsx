import React from 'react';
import Button from '../../atoms/button/Button';
import logo from '../../../../assets/CF-Logo-Box.svg'

const Header = () => {
  return (
    <header className='container'>
      <div className='flex items-center justify-between mt-[19px]'>
        <div className='flex items-center gap-[8px]'>
          <img src={logo} alt='logo' className='w-[32px] h-[32px]'/>
          <div className='text-[26.12px] leading-[31.82px]'>CircleFunds</div>
        </div>
        <div className='flex  gap-[32px] text-[20px] leading-[24.36px]'>
          <p className=''>Features</p>
          <p className='font'>FAQ</p>
        </div>
        <div className='w-[166px]'>
          <Button
            heading='Get Started'
            className='text-sm h-[56px]  w-[166px] text-[#371C5C] bg-[#F4F2F7]'
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
