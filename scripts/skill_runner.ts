import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "513",
  "slug": "vn-thu-tuc-ly-lich-tu-phap-vneid",
  "title": "Hướng dẫn Thủ tục Xin Cấp Phiếu Lý lịch Tư pháp Trực tuyến qua VNeID và Dịch vụ công",
  "description": "Hướng dẫn quy trình đăng ký cấp Phiếu Lý lịch tư pháp số 1 và số 2 trực tuyến qua ứng dụng VNeID hoặc Cổng Dịch vụ công, kiểm tra mục đích sử dụng và thời hạn trả kết quả.",
  "category": "Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Loại phiếu cần xin",
      "detail": "Phiếu Lý lịch tư pháp số 1 hoặc Phiếu Lý lịch tư pháp số 2."
    },
    {
      "field": "Thông tin cư trú",
      "detail": "Địa chỉ thường trú hiện tại và lịch sử nơi cư trú từ đủ 14 tuổi."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định đúng loại Phiếu số 1 hay số 2",
      "actions": [
        "Chọn Phiếu số 1 cho mục đích xin việc, cấp Work Permit, bổ sung hồ sơ doanh nghiệp.",
        "Chọn Phiếu số 2 chỉ khi cơ quan yêu cầu đích danh (thủ tục nước ngoài/tố tụng)."
      ]
    },
    {
      "stepTitle": "Kê khai trên VNeID và theo dõi nhận bản điện tử",
      "actions": [
        "Đăng nhập VNeID mức 2 -> Thủ tục hành chính -> Cấp Phiếu Lý lịch tư pháp.",
        "Kiểm tra kỹ thông tin nhân thân, thanh toán lệ phí trực tuyến và nhận bản điện tử trên VNeID."
      ]
    }
  ],
  "rules": [
    "Phiếu số 2 không được ủy quyền cho người khác làm thay theo quy định pháp luật.",
    "Thời hạn cấp thông thường không quá 10 ngày làm việc (15 ngày nếu cần xác minh phức tạp)."
  ],
  "pitfalls": [
    "Kê khai nhầm Phiếu số 1 thành số 2 hoặc thiếu thông tin quá trình cư trú làm chậm xác minh.",
    "Quên thanh toán lệ phí sau khi gửi tờ khai."
  ],
  "checklist": [
    "Chọn đúng loại Phiếu số 1 hoặc số 2",
    "Hoàn tất kê khai VNeID, thanh toán lệ phí và lưu mã hồ sơ"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
