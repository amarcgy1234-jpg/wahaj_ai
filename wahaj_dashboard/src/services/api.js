const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getMockProject = async () => {
  const response = await fetch("/data/PRJ-1001.json");
  return response.json();
};

export const api = {
  async listProjects() {
    const project = await getMockProject();
    return [
      {
        project_id: project.project_id,
        compliance_score: project.compliance_results.score
      }
    ];
  },
  async getProject(projectId) {
    const project = await getMockProject();
    await delay(200);
    return { ...project, project_id: projectId ?? project.project_id };
  },
  async runAnalysis(projectId) {
    const project = await getMockProject();
    await delay(350);
    return { ...project, project_id: projectId ?? project.project_id };
  },
  async getGovernanceSummary() {
    const project = await getMockProject();
    await delay(200);
    return project.governance_summary;
  },
  async getReports(projectId) {
    await delay(150);
    return {
      project_id: projectId
    };
  }
};
