import React from 'react';

const loading = () => {
  return (
    <div className='min-h-[500px] flex flex-col items-center justify-center'>
      <span className="loading loading-spinner text-secondary"></span>
    </div>
  );
};

export default loading;