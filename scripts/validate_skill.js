#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
