import { CRMMessage, Enquiry } from '../types';

export const initialEnquiriesData: Enquiry[] = [
  {
    id: 'enq-1',
    propertyId: 'cedar-house-pune',
    propertyName: 'The Cedar House',
    propertyImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    agentId: 'agent-1',
    agentName: 'Rhea Malhotra',
    userName: 'Alex DeSouza',
    userEmail: 'alex.desouza@example.com',
    userPhone: '+91 98200 99881',
    enquiryType: 'Buy',
    message: 'I am looking to schedule an in-depth private tour of The Cedar House. Could you provide structural blueprints, society NOC details, and parking clearances?',
    status: 'In Progress',
    date: '2026-08-23',
    priority: 'VIP'
  },
  {
    id: 'enq-2',
    propertyId: 'aria-residences-mumbai',
    propertyName: 'Aria Residences',
    propertyImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
    agentId: 'agent-1',
    agentName: 'Rhea Malhotra',
    userName: 'Alex DeSouza',
    userEmail: 'alex.desouza@example.com',
    userPhone: '+91 98200 99881',
    enquiryType: 'Buy',
    message: 'Interested in the higher floor simplex unit. Can we arrange a visit around sunset to inspect natural light?',
    status: 'Responded',
    date: '2026-08-21',
    priority: 'High'
  },
  {
    id: 'enq-3',
    propertyId: 'the-elysian-mumbai-rent',
    propertyName: 'The Elysian Sky Residence',
    propertyImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=600&q=80',
    agentId: 'agent-1',
    agentName: 'Rhea Malhotra',
    userName: 'Alex DeSouza',
    userEmail: 'alex.desouza@example.com',
    userPhone: '+91 98200 99881',
    enquiryType: 'Rent',
    message: 'Looking for a 2-year corporate lease starting October 1st. Are maintenance dues included in the quoted rent?',
    status: 'Closed',
    date: '2026-07-28',
    priority: 'Medium'
  }
];

export const initialMessagesData: CRMMessage[] = [
  {
    id: 'msg-1',
    senderName: 'Devashish Parekh',
    senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    senderRole: 'Client',
    recipientName: 'Rhea Malhotra',
    propertyTitle: 'Aria Residences, Mumbai',
    subject: 'Sunset Viewing Confirmation & Car Parking Allotment',
    lastMessage: 'Thank you Rhea, I look forward to meeting your team on Sunday at 4:30 PM.',
    timestamp: '10:42 AM',
    unread: true,
    thread: [
      {
        id: 't-1',
        sender: 'Devashish Parekh',
        text: 'Hi Rhea, I am very keen on the 38th-floor unit at Aria Residences. Could we arrange a viewing during golden hour?',
        time: 'Yesterday, 04:15 PM',
        isUser: false
      },
      {
        id: 't-2',
        sender: 'Rhea Malhotra',
        text: 'Hello Mr. Parekh. Absolutely, I have reserved the private sunset viewing for you this Sunday at 4:30 PM. I will also have the title deeds and layout plans ready for you.',
        time: 'Yesterday, 05:20 PM',
        isUser: true
      },
      {
        id: 't-3',
        sender: 'Devashish Parekh',
        text: 'Thank you Rhea, I look forward to meeting your team on Sunday at 4:30 PM.',
        time: '10:42 AM',
        isUser: false
      }
    ]
  },
  {
    id: 'msg-2',
    senderName: 'Natasha Roy Kapoor',
    senderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    senderRole: 'Client',
    recipientName: 'Rhea Malhotra',
    propertyTitle: 'The Grove Villa, Assagao',
    subject: 'Atelier conversion permissions in Assagao',
    lastMessage: 'Let me review the heritage zone guidelines you shared.',
    timestamp: 'Yesterday',
    unread: false,
    thread: [
      {
        id: 't-201',
        sender: 'Natasha Roy Kapoor',
        text: 'Hi Rhea, does the guest cottage at The Grove Villa permit conversion into an acoustic painting atelier?',
        time: 'Aug 22, 11:30 AM',
        isUser: false
      },
      {
        id: 't-202',
        sender: 'Rhea Malhotra',
        text: 'Yes Natasha, the independent pavilion is zoned for ancillary artistic use without structural alterations. I have sent the municipal architectural clearances to your email.',
        time: 'Aug 22, 01:10 PM',
        isUser: true
      }
    ]
  },
  {
    id: 'msg-3',
    senderName: 'Arjun Nambiar',
    senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    senderRole: 'Client',
    recipientName: 'Kabir Varma',
    propertyTitle: 'Meridian Heights, Bengaluru',
    subject: 'NRI Documentation & Power of Attorney queries',
    lastMessage: 'Understood. My legal counsel in Bengaluru will connect with you tomorrow.',
    timestamp: 'Aug 22',
    unread: false,
    thread: [
      {
        id: 't-301',
        sender: 'Arjun Nambiar',
        text: 'Hi Kabir, regarding Meridian Heights, can my local attorney execute the sale deed registration via PoA?',
        time: 'Aug 22, 09:00 AM',
        isUser: false
      },
      {
        id: 't-302',
        sender: 'Kabir Varma',
        text: 'Hi Arjun, yes, we frequently structure high-value transactions for NRI clients using apostilled Power of Attorney. Our legal partners handle the complete notarization.',
        time: 'Aug 22, 10:45 AM',
        isUser: true
      }
    ]
  }
];
