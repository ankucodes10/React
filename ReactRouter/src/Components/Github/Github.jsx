import { memo, useEffect, useState } from 'react';

const Github = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch('https://api.github.com/user/ankucodes10')
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setData(data);
      });
  }, []);

  return (
    <div className="text-center bg-gray-600 text-3xl text-white m-4 p-4">
      Github followers: {data.followers}
      <div className="flex justify-center mt-4">
        <img 
  src={data.avatar_url || 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'} 
  alt="Git picture" 
  width={300} 
/>

      </div>
    </div>
  );
};

export default memo(Github);
