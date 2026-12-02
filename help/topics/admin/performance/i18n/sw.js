export default {
  review: true,
  areas: {
    performance: { title: 'Utendaji wa timu', description: 'Utendaji wa timu unapanga wafanyakazi kwa mauzo waliyoingiza, pamoja na alama za wageni na jinsi wanavyohudumia vyakula vilivyo tayari kwa haraka.' },
  },
  topics: {
    'admin.performance.ranking': {
      title: 'Nani anauza zaidi',
      subtitle: 'Wafanyakazi wamepangwa kwa mauzo waliyoingiza',
      about: 'Ona wafanyakazi wanaoleta mauzo mengi zaidi, ili uwatuze au ujue nani anahitaji msaada.',
      steps: [
        'Utendaji wa timu unapanga wafanyakazi kwa mauzo waliyoingiza.',
        'Mstari mwekundu unaonyesha sehemu ya mauzo ya kila mtu kwa haraka.',
        'Linganisha oda, mapato na wastani wa bili kwa kila mtu.',
        'Gusa {days7} au {days30} kubadilisha kipindi.',
        'Mauzo yanahesabiwa kwa yule aliyeingiza oda.',
      ],
    },
    'admin.performance.service-quality': {
      title: 'Alama za huduma na kasi',
      subtitle: 'Alama za wageni na jinsi vyakula vinavyofika mezani haraka',
      about: 'Angalia jinsi wageni wanavyompa alama kila mtu na muda chakula kilicho tayari kinasubiri kabla ya kuhudumiwa.',
      steps: [
        '{service} inaonyesha wastani wa alama za wageni kwa kila mtu.',
        'Nyota nyingi zilizojaa zinamaanisha wageni wenye furaha zaidi.',
        '{delivered} inahesabu vyakula alivyoweka alama kuwa vimehudumiwa.',
        '{avgDelivery} ni muda chakula kilicho tayari kilisubiri — kidogo ni bora.',
        'Tumia hii kuwatuza wafanyakazi bora, au weka kamisheni yao kwenye {team}.',
      ],
    },
  },
};
