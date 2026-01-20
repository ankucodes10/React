import { memo } from 'react';
import { useParams } from 'react-router-dom';

const User = () => {
    const {userid}= useParams()

  return (
    <div className='text-3xl bg-gray-600 text-white text-center p-4'>
      User: {userid}
    </div>
  );
};

export default memo(User);