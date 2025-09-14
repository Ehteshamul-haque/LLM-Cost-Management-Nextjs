const ProjectSchema = new Schema({
    name: { type: String, required: true },
    description: String,
    teamId: { type: Types.ObjectId, ref: 'Team', required: true },
    createdAt: { type: Date, default: Date.now }
  });
  
  export default model('Project', ProjectSchema);
  