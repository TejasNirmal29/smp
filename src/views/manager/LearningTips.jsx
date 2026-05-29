import Help from "@views/manager/Help";

export default function LearningTips({ role = "manager" }) {
  return <Help role={role} />;
}
