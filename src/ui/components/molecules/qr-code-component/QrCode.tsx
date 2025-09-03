import React from 'react';
import qrCode from '../../../../assets/QR-code.svg';

interface QrCodeI {
  imgClass?: string;
  textClass?:string;
}

const QrCode = ({ imgClass, textClass }: QrCodeI) => {
  return (
    <>
      <div className='text-center mt-[56px]'>
        <img
          src={qrCode}
          alt='qr code'
          className={`w-[116px] h-[116px] mx-auto ${imgClass}`}
        />
        <div className={`text-base mt-[19px] ${textClass} `}>
          Scan to download
        </div>
      </div>
    </>
  );
};

export default QrCode;
