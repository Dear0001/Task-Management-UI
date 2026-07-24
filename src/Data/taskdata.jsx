import React from 'react';

const taskdata = [
  {
    id: 1,
    task: 'Learn about Next js',
    companyname: 'J Trust Royal Bank',
    status: 'Completed',
    from: '15/05/2024',
    to: '15/05/2024',
    attachment: 'Mobile_App_V!.exe',
  },
    {
      id: 2,
      task: 'Set up development environment for React',
      companyname: 'Acme Corp',
      status: 'On Progress',
      from: '20/05/2024',
      to: '27/05/2024',
      attachment: 'dev_env_setup.txt'
    },
    {
      id: 3,
      task: 'Design user interface (UI) for a new feature',
      companyname: 'Creative Studios',
      status: 'Not yet',
      from: '18/05/2024',
      to: '25/05/2024',
      attachment: 'ui_design_mockups.figma'
    },
    {
      id: 4,
      task: 'Develop backend API for mobile application',
      companyname: 'Global Enterprises',
      status: 'Not yet',
      from: '22/05/2024',
      to: '12/06/3034',
      attachment: 'api_design_doc.md'
    },
    {
      id: 5,
      task: 'Write unit tests for a critical component',
      companyname: 'Tech Solutions Inc.',
      status: 'Completed',
      from: '19/05/2024',
      to: '21/05/2024',
      attachment: 'unit_tests.js'
    },
    {
      id: 6,
      task: 'Deploy website to production server',
      companyname: 'Cloud Services',
      status: 'Not yet',
      from: '23/05/2024',
      to: '24/05/2024',
      attachment: 'deployment_script.sh'
    },
    {
      id: 7,
      task: 'Investigate performance bottleneck in application',
      companyname: 'Security First',
      status: 'On Progress',
      from: '21/03/2024',
      to: '21/05/2024',
      attachment: 'performance_analysis.log'
    },

];

const Taskdata = () => {
  return taskdata;
};

export default Taskdata;
