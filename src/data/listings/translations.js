const labels = {
  "Current Listings": ["当前挂牌", "目前掛牌"],
  "Explore residential properties, commercial real estate, and business acquisition opportunities in British Columbia.": [
    "浏览不列颠哥伦比亚省的住宅、商业地产及企业收购机会。",
    "瀏覽卑詩省的住宅、商業地產及企業收購機會。",
  ],
  "Listing categories": ["挂牌分类", "掛牌類別"],
  "All Listings": ["全部挂牌", "全部掛牌"],
  Residential: ["住宅", "住宅"],
  Commercial: ["商业地产", "商業地產"],
  "Business Opportunities": ["商业机会", "商業機會"],
  "Draft preview": ["草稿预览", "草稿預覽"],
  "Under Offer": ["已有报价", "已有出價"],
  Sold: ["已售", "已售"],
  "Listing Reference": ["项目编号", "項目編號"],
  "View Opportunity": ["查看项目", "查看項目"],
  "There are currently no listings in this category.": ["此分类暂无挂牌项目。", "此類別目前沒有掛牌項目。"],
  "Browse selected residential projects": ["浏览精选住宅项目", "瀏覽精選住宅項目"],
  "Request Confidential Information": ["索取保密资料", "索取保密資料"],
  "Request Information": ["索取资料", "索取資料"],
  "Contact Listing Representative": ["联系挂牌经纪", "聯絡掛牌經紀"],
  "Opportunity Summary": ["项目摘要", "項目摘要"],
  "Opportunity Overview": ["项目概况", "項目概況"],
  "Investment Highlights": ["项目亮点", "項目亮點"],
  "Potential Purchasers": ["潜在买家", "潛在買家"],
  "This opportunity may be of interest to:": ["此项目可能适合以下买家：", "此項目可能適合以下買家："],
  "Transaction Structure": ["交易结构", "交易結構"],
  "Confidential Information": ["保密资料", "保密資料"],
  "Acquisition Process": ["收购流程", "收購流程"],
  Disclaimer: ["免责声明", "免責聲明"],
  "Full Name": ["姓名", "姓名"],
  "Company Name": ["公司名称", "公司名稱"],
  "Email Address": ["电子邮箱", "電郵地址"],
  "Phone Number": ["电话号码", "電話號碼"],
  "Buyer Type": ["买家类型", "買家類型"],
  "Select buyer type": ["请选择买家类型", "請選擇買家類型"],
  "Aggregate Producer": ["骨料生产商", "骨料生產商"],
  "Construction Company": ["建筑公司", "建築公司"],
  "Infrastructure Contractor": ["基础设施承包商", "基礎設施承包商"],
  "Building Materials Supplier": ["建材供应商", "建材供應商"],
  "Private Investor": ["私人投资者", "私人投資者"],
  "Real Estate Broker / Advisor": ["房地产经纪／顾问", "地產經紀／顧問"],
  Other: ["其他", "其他"],
  Message: ["留言", "留言"],
  "REALTOR®": ["房地产经纪（REALTOR®）", "地產經紀（REALTOR®）"],
  "Listing enquiry": ["项目询盘", "項目查詢"],
  "Qualified prospective purchasers are invited to contact the listing representative to discuss this opportunity and request further information.": [
    "欢迎符合资格的潜在买家联系挂牌经纪，了解项目并索取更多资料。",
    "歡迎符合資格的潛在買家聯絡掛牌經紀，了解項目並索取更多資料。",
  ],
  "I understand that confidential information may only be released to qualified prospective purchasers following the execution of a Non-Disclosure Agreement.": [
    "我了解，保密资料仅在符合资格的潜在买家签署保密协议后方可提供。",
    "我了解，保密資料僅在符合資格的潛在買家簽署保密協議後方可提供。",
  ],
  "See how we handle enquiry information in our ": ["请参阅", "請參閱"],
  "Privacy Policy": ["隐私政策", "私隱政策"],
  "privacy notice ending": ["，了解我们如何处理询盘信息。", "，了解我們如何處理查詢資料。"],
  "Draft preview. Submitting this form sends a real enquiry.": [
    "草稿预览。提交表单会发送实际询盘。",
    "草稿預覽。提交表格會發送實際查詢。",
  ],
  "Sending…": ["正在提交…", "正在提交…"],
  "Your enquiry has been submitted.": ["您的询盘已提交。", "您的查詢已提交。"],
  "Please complete the required fields and check your email address.": ["请完成必填项并检查电子邮箱格式。", "請完成必填項目並檢查電郵地址格式。"],
  "We couldn’t submit your enquiry. Please try again or ": [
    "未能提交您的询盘。请重试，或",
    "未能提交您的查詢。請重試，或",
  ],
  "email the listing representative": ["发送邮件给挂牌经纪", "發電郵給掛牌經紀"],
  ".": ["。", "。"],
  "Current Listings | Trust Realty": ["当前挂牌 | Trust Realty", "目前掛牌 | Trust Realty"],
  "Explore residential, commercial real estate, and business acquisition opportunities in British Columbia with Trust Realty.": [
    "通过 Trust Realty 浏览不列颠哥伦比亚省的住宅、商业地产及企业收购机会。",
    "透過 Trust Realty 瀏覽卑詩省的住宅、商業地產及企業收購機會。",
  ],
};



export function listingLabel(lang, label) {
  const index = lang === "zh-CN" ? 0 : lang === "zh-TW" ? 1 : -1;
  return labels[label]?.[index] ?? label;
}

export function listingCount(lang, count) {
  if (lang === "zh-CN") return `共 ${count} 个挂牌项目`;
  if (lang === "zh-TW") return `共 ${count} 個掛牌項目`;
  return `${count} ${count === 1 ? "listing" : "listings"}`;
}

export function localizeListing(listing) {
  return listing;
}
