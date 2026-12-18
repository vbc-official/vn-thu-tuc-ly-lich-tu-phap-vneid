#!/usr/bin/env python3
"""Python runner and input validator for vn-thu-tuc-ly-lich-tu-phap-vneid."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
