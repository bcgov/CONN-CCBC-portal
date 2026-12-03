import commonAssessment from './commonAssessment';

const permittingSchema = {
  permitting: {
    properties: {
      ...commonAssessment,
      decision: {
        title: 'Flags',
      },
    },
  },
};

export default permittingSchema;
