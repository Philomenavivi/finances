
export default function Who() {
  const mylinks = [
    {
      name: 'about',
      path: '/',
      content: "AAS is a pan-African organization that promotes the development of science and technology in Africa. We are committed to advancing scientific research, education, and innovation across the continent. Our mission is to foster collaboration among African scientists, policymakers, and stakeholders to address the challenges facing Africa and to promote sustainable development through science and technology."

    },
    {
      name: 'contact',
      path: '/',
      content: "Get in touch with us to learn more about our work and how you can get involved.through our contact page. We welcome inquiries, feedback, and collaboration opportunities from individuals and organizations interested in advancing science and technology in Africa."

    },
    {
      name: 'our partners',
      path: '/',
      content: "We collaborate with various partners across Africa to advance science and technology. Our partners include research institutions, government agencies, and private sector organizations."

    },
    {
      name: 'whistle',
      path: '/',
      content: "We are committed to maintaining the highest standards of integrity and transparency in all our operations."

    },
    {
      name: 'strategic plan',
      path: '/',
      content: "Our strategic plan outlines our goals and objectives for advancing science and technology in Africa. We are committed to achieving sustainable development through innovation and collaboration."

    },


  ];




  return (

    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6'>
      {mylinks.map((linksData, i) => (
        <div className='bg-gray-300 left-0 p-6 rounded-lg px-4 py-2 shadow-md' key={i}>
          <h2 className='text-xl font-bold mb-4'>{linksData.name}</h2>
          <p className='text-gray-700'>{linksData.content}</p>
        </div>
      ))}
    </div >
  )
}
