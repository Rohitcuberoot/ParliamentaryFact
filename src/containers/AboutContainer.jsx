import { BorderBottom } from '@mui/icons-material';
import { Box, Divider } from '@mui/material';
import Text from 'components/common/Text';
import '../App.css';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AboutContainer() {
  const navigate = useNavigate();
  const aboutSectionHeadings = new Set([
    'Our Purpose',
    'What We Do',
    'Data and Research Approach',
    'Bridging Citizens and Parliament',
    'Independence and Neutrality',
    'Our Vision',
  ]);
  const impactSectionHeadings = new Set([
    'Why Parliamentary Fact Matters',
    'Promoting Transparency in Democratic Institutions',
    'Empowering Citizens with Information',
    'Encouraging Greater Legislative Participation',
    'Simplifying Parliamentary Processes',
    'Supporting Data-Driven Public Dialogue',
    'Bringing Citizens Closer to Democracy',
  ]);

  const aboutUs = [
    'Parliamentary Fact is a social entrepreneurship–driven research and media platform and an independent think tank committed to strengthening India’s parliamentary democracy. The platform focuses on tracking, analysing, and evaluating the performance of Parliament, State Legislative Assemblies, and elected representatives using verified data, facts, and objective research.',

'Our mission is to make parliamentary information transparent, accessible, and understandable for citizens, researchers, journalists, and policy observers. By organising publicly available legislative data in a structured and meaningful format, Parliamentary Fact provides insights into the functioning of democratic institutions and the participation of elected representatives in parliamentary proceedings.',

'Our Purpose',

'Parliamentary Fact was established with the objective of promoting transparency, accountability, and informed public engagement in India’s parliamentary system. By focusing on parliamentary reforms and the quality of legislative business, the platform aims to bring greater public attention to how Parliament and State Assemblies function, and how elected representatives participate in legislative processes.',

'Through data-driven research and analysis, Parliamentary Fact seeks to:',
'• Promote transparency in parliamentary and legislative functioning',
'• Encourage constructive public discussion on legislative performance',
'• Strengthen democratic accountability through verified data',
'• Support informed citizen participation in democratic processes',

'What We Do',

'Parliamentary Fact collects, studies, and analyses publicly available information related to parliamentary and legislative activities, including:',
'• Participation in debates and discussions',
'• Questions asked during parliamentary sessions',
'• Issues raised in the House',
'• Motions, proposals, and legislative initiatives',
'• Other parliamentary activities recorded during legislative sessions',

'Using this data, the platform presents analytical insights, comparative studies, ratings, and rankings to help citizens better understand the level of participation of their elected representatives.',

'Data and Research Approach',

'All analysis presented on Parliamentary Fact is based on publicly available data from official sources, including:',
'• The official website of the Parliament of India (sansad.in)',
'• Official websites of State Legislative Assemblies',
'• Public parliamentary records and legislative documents',

'The platform applies objective analytical methods and research-based evaluation to study parliamentary participation and legislative activity.',

'Bridging Citizens and Parliament',

'Parliamentary Fact serves as a vital bridge between citizens and their elected representatives. By simplifying complex parliamentary procedures and presenting legislative data in an accessible format, the platform helps citizens better understand the functioning of democratic institutions.',

'Through this effort, Parliamentary Fact empowers citizens with facts, verified information, and research-based insights, encouraging responsible governance and constructive democratic engagement.',

'Independence and Neutrality',

'Parliamentary Fact operates as an independent, non-partisan platform. It is not affiliated with any political party, government institution, or legislative body. All research, analysis, and insights presented on the platform are based solely on objective data analysis and publicly available information.',

'Our Vision',

'Our vision is to contribute to a more transparent, accountable, and people-centric parliamentary system in India. By making legislative data easier to understand and publicly accessible, Parliamentary Fact seeks to strengthen democratic awareness, promote responsible governance, and encourage a more effective and responsive parliamentary democracy.'
];
const ourVision = [
  "Why Parliamentary Fact Matters",

  "India is the world’s largest democracy, and Parliament and State Legislative Assemblies are at the heart of this democratic system. However, for many citizens, it is often difficult to understand how these institutions function and how actively their elected representatives participate in legislative proceedings.",

  "Parliamentary Fact works to bridge this gap by presenting parliamentary information in a clear, data-driven, and accessible format. Our goal is to help citizens better understand the functioning of democratic institutions and the legislative participation of their elected representatives.",

  "Promoting Transparency in Democratic Institutions",

  "Parliamentary Fact organizes and presents publicly available parliamentary data in a structured and accessible format. By doing so, the platform helps citizens understand how their elected representatives participate in legislative debates, raise issues, and contribute to parliamentary business.",

  "This approach contributes to greater transparency and accountability in democratic institutions.",

  "Empowering Citizens with Information",

  "A strong democracy depends on informed and engaged citizens. Parliamentary Fact provides clear and fact-based insights into parliamentary activities, enabling citizens to better understand the legislative performance of their representatives.",

  "By making parliamentary data easier to access and interpret, the platform empowers citizens to participate more meaningfully in democratic discussions.",

  "Encouraging Greater Legislative Participation",

  "When legislative participation becomes more visible through data and analysis, it naturally encourages greater engagement and healthy competition among elected representatives.",

  "Parliamentary Fact highlights parliamentary activities in a constructive manner, encouraging representatives to take a more active role in debates, discussions, and legislative work.",

  "Simplifying Parliamentary Processes",

  "Parliamentary procedures and legislative records can often be complex and difficult for the public to interpret. Parliamentary Fact simplifies these processes by presenting information in a clear, structured, and user-friendly format.",

  "This helps citizens, students, researchers, and media professionals better understand how parliamentary institutions function.",

  "Supporting Data-Driven Public Dialogue",

  "Public debate around governance and democracy is most meaningful when it is based on facts and reliable information. Parliamentary Fact contributes to this by providing verified data and analytical insights on parliamentary participation.",

  "The platform aims to become a trusted reference point for journalists, researchers, students, and citizens interested in legislative affairs.",

  "Bringing Citizens Closer to Democracy",

  "Beyond presenting data, Parliamentary Fact seeks to strengthen the relationship between citizens and their democratic institutions. By making legislative information more transparent and accessible, the platform helps bring Parliament and State Assemblies closer to the people they represent.",

  "Through this effort, Parliamentary Fact contributes to building a more transparent, accountable, and citizen-centric parliamentary democracy."
];
  const leadership = [
    "Neeraj Gupta is the Founder and Editor in Chief of parliamentary Fact. He has been the editor of the annual report book of Lok Sabha 'Representatives at Work', released by Center for Democracy and Peace, since the last 11 years.The latest edition of the book based on 15th Lok Sabha, published in 2016, was lauded by the then President of India Shri Pranab Mukherjee and Prime Minister of India Shri Narendra Modi.",

    'Neeraj Gupta started his career as a cartoonist with the Hindi daily Nav Bharat in Madhya Pradesh, and has served many media organisation like Channel 7 (IBN 7), Dainik Jagran, besides being a columnist as a Cartoonist in Rediff News. His exhibition ‘Sansad Par Hamla’ in 2006, took a jibe at Parliamentarian behaviour that could well be seen as an attack on Parliament, and became a big hit. Since then he held many other exhibitions based on subject of social and public awareness across the country.',

    "He is also associated with the NGO Mass for Awareness, under which he launched 'Vote for India' in 2013, a campaign for rising awareness of voting rights that reached millions.",

    ' Parliamentaryfact.com is the brainchild of Neeraj Gupta, with which he hopes to enhance the quality of vote in our country. He believes that people should review the performance of their representatives in the Parliament and thereby cast their votes. This could strengthen the roots of democracy and our Parliament. According to him, people, who elect and send their representatives to the Parliament, should be informed about their participation and performance in the Parliament. Their accountability should be checked. The quantity of vote in our country has increased over the years, but the quality needs to revised. And that can be done only when the gap between voters and their representatives will reduce. That will be democracy in true sense.',
  ];

  const researchEndorement = [
    {
      image: '/Assets/about/image5.jfif',
      caption:
        "Report present to Hon'ble Prime Minister of India Mr. Narendra Modi along with Shri Neeraj Gupta, Editor –in-Chief, Parliamentary Business. (Second left)",
    },
    {
      image: '/Assets/about/image4.jfif',
      caption:
        "Report present to then Hon'ble President of India Shri Pranab Mukherjee along with Shri Neeraj Gupta, Editor –in-Chief, Parliamentary Business. (Last Right)",
    },
    {
      image: '/Assets/about/image3.jfif',
      caption:
        "Report present to Hon'ble Vice Prasident of India Shri M. Venkaiah Naidu, along with Shri Neeraj Gupta, Editor –in-Chief, Parliamentary Business. (Right)",
    },
    {
      image: '/Assets/about/image4.jfif',
      caption:
        "Report present to Hon'ble External Affairs Minister of India Smt. Sushma Swaraj, along with Shri Neeraj Gupta, Editor –in-Chief, Parliamentary Business. (Right)",
    },
    {
      image: '/Assets/about/image2.jfif',
      caption:
        "Report present to Hon'ble MOS of the Ministry of Power, Coal and New and Renewable Energy (Independent Charge) Shri Piyush Goyal along with Shri Neeraj Gupta, Editor –in-Chief, Parliamentary Business. (Right)",
    },
    {
      image: '/Assets/about/image1.jfif',
      caption:
        "Research report of five years of 15th LokSabha ‘Representatives at Work‘ released on 7th May 2015 at Parliament House by then Hon'ble Speaker Lok Sabha Smt. Sumitra Mahajan, Dr. Subhash C. Kashyap, Constitutional expert & along with Shri Neeraj Gupta, Editor –in-Chief, Parliamentary Business. (Right)",
    },
  ];
  useEffect(() => {
    window.scroll(0, 0);
  }, []);
  const [selected, setSelected] = useState('about-us');
  const url = window.location.href;
  const parts = url.split('/');
  let lastComponent = parts[parts.length - 1];
  if (lastComponent === '') {
    lastComponent = parts[parts.length - 2];
  }
  useEffect(() => {
    setSelected(lastComponent);
  }, [lastComponent]);
  return (
    <Box
      className="aboutContainer"
      sx={{ display: 'flex', margin: '2rem', gap: {xs:'0.5rem',md:'2rem'} }}
    >
      <Box
        className="aboutTabVal"
        sx={{
          alignSelf: 'flex-start',
          position: 'sticky',
          top: '2rem',
          marginLeft: {xs:0,md:'1rem'},
          display: 'flex',
          overflow:{xs:'scroll',md:'hidden'},
          width:{xs:'100%',md:'min-content'},
          gap: '1rem',
        }}
      >
        <Box
          onClick={() => {
            navigate('/about-us');
          }}
          sx={{borderRight: {xs:'1px solid #000000DE',md:'none'},paddingRight:'0.5rem'} }
        >
          <Text
            sx={{
              color: selected === 'about-us' ? '#000' : '#767676',
              fontWeight: selected === 'about-us' ? 'bold' : '',
              cursor: 'pointer',
               textWrap:'noWrap'
               
            }}
            text={'About Us'}
          />
          <Divider className="MobileViewRemove" sx={{ marginTop: '8px' }} />
        </Box>
        <Box
          onClick={() => {
            navigate('our-vision');
          }}
          sx={{borderRight: {xs:'1px solid #000000DE',md:'none'},paddingRight:'0.5rem'} }
        >
          <Text
            sx={{
              color: selected === 'our-vision' ? '#000' : '#767676',
              fontWeight: selected === 'our-vision' ? 'bold' : '',
              cursor: 'pointer', 
              textWrap:'noWrap'
            }}
            text={'Our Impact'}
          />
          <Divider className="MobileViewRemove" sx={{ marginTop: '8px' }} />
        </Box>
        <Box
          onClick={() => {
            navigate('leadership');
          }}
          sx={{borderRight: {xs:'1px solid #000000DE',md:'none'},paddingRight:'0.5rem'} }
        >
          <Text
            sx={{
              color: selected === 'leadership' ? '#000' : '#767676',
              fontWeight: selected === 'leadership' ? 'bold' : '',
              cursor: 'pointer',
              textWrap:'noWrap'
            }}
            text={'Leadership'}
          />
          <Divider className="MobileViewRemove" sx={{ marginTop: '8px' }} />
        </Box>
        <Box
          onClick={() => {
            navigate('research-endorsement');
          }}
          sx={{paddingRight:'0.5rem'} }
        >
          <Text
            sx={{
              color: selected === 'research-endorsement' ? '#000' : '#767676',
              fontWeight: selected === 'research-endorsement' ? 'bold' : '',
              cursor: 'pointer',
              textWrap:{xs:'noWrap',md:'wrap'}
            }}
            text={'Research Endorsement'}
          />
          <Divider className="MobileViewRemove" sx={{ marginTop: '8px' }} />
        </Box>
      </Box>
      <div style={{ background: 'rgba(0, 0, 0, 0.12)', width: '2px' }}></div>
      {selected === 'about-us' && (
        <Box
          className="aboutContent"
          sx={{ display: 'flex', flexDirection: 'column' }}
        >
          {aboutUs.map((val, index) => (
            <Text
              sx={{
                color: aboutSectionHeadings.has(val) ? '#000' : '#353434',
                fontWeight: aboutSectionHeadings.has(val) ? 'bold' : 'normal',
                fontSize: '14px',
                mb: aboutSectionHeadings.has(val) ? '0.2rem' : '1rem',
              }}
              text={val}
            />
          ))}
        </Box>
      )}
      {selected === 'leadership' && (
        <Box
          className="aboutContent"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            borderLeft: '3px solid rgba(0, 0, 0, 0.12)',
            paddingLeft: { xs: '0.75rem', md: '1rem' },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <Box
              component="img"
              src="/Assets/ads/Neeraj.jpeg"
              alt="Neeraj Gupta"
              sx={{
                width: { xs: '140px', md: '200px' },
                height: 'auto',
                maxHeight: { xs: '200px', md: '260px' },
                objectFit: 'contain',
                backgroundColor: '#fff',
                borderRadius: '10px',
                border: '1px solid rgba(0, 0, 0, 0.12)',
                flexShrink: 0,
              }}
            />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <Text
                sx={{
                  color: '#000',
                  fontSize: '16px',
                  fontWeight: 'bold',
                }}
                text={'Neeraj Gupta'}
              />
              <Text
                sx={{
                  color: '#353434',
                  fontSize: '14px',
                  fontWeight: '600',
                }}
                text={'Founder and CEO of the parliament.com'}
              />
            </Box>
          </Box>
          {leadership.map((val, index) => (
            <Text
              sx={{
                color: '#353434  ',
                 textWrap:{xs:'wrap',md:'wrap'},
                fontSize: '14px',
              }}
              text={val}
            />
          ))}
        </Box>
      )}
      {selected === 'research-endorsement' && (
        <Box
          className="aboutContent"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            paddingBottom: '3rem',
            
          }}
        >
          {researchEndorement.map((val, index) => (
            <Box sx={{width:'100%',overflow:'hidden'}}>
              <img 

              className="researchEndorsementImage"
                style={{
                 
                  maxWidth:'700px',
                 
                  marginTop: index === 'about-us' ? '' : '1rem',
                }}
                src={val.image}
              />

<Box
  sx={{
    maxWidth:'700px',
    display: 'flex',
    marginTop: '0.5rem',
    marginBottom: '20px',
    fontWeight: '600',
    fontSize: '18px',
  }}
>
  <Text
              sx={{
                color: '#353434  ',
                fontSize: '14px',
              }}
              text={val.caption}
            />
</Box>


            </Box>
          ))}
        </Box>
      )}
      {selected === 'our-vision' && (
          <Box
          className="aboutContent"
          sx={{ display: 'flex', flexDirection: 'column' }}
        >
          {ourVision.map((val, index) => (
            <Text
              sx={{
                color: '#353434  ',
                fontSize: '14px',
                fontWeight: impactSectionHeadings.has(val.trim()) ? 'bold' : 'normal',
                mb: impactSectionHeadings.has(val.trim()) ? '0.2rem' : '1rem',
              }}
              text={val}
            />
          ))}
        </Box>
      )}
    </Box>
  );
}
