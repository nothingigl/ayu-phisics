// These identifiers match Model.id and the experiment catalogue, never card order.
export const applicationExperimentIds = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14,
] as const;
export type ApplicationExperimentId = (typeof applicationExperimentIds)[number];
export function hasApplications(id: number): id is ApplicationExperimentId {
  return applicationExperimentIds.some((experimentId) => experimentId === id);
}
export function applicationKeys(id: ApplicationExperimentId) {
  return {
    intro: `application${id}Intro` as const,
    examples: ([1, 2, 3] as const).map((slot) => ({
      title: `application${id}Title${slot}` as const,
      text: `application${id}Text${slot}` as const,
    })),
  };
}
