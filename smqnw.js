const _0x16e6 = ['wpdCwovDiA==','UEnChCg8ei3DksOm','wrthwp/CqA==','B8KhMn1Hw689Yw==','w54fwqLCsXDCnMO3w5s=','w5I+BiE=','E8ONEXjCk8KLw7HCtHMjVMO2w4RAw7PClAIBwqXDn8KLw5F9HgjCusKuQEk2wrl/wqcESAbCpcO5w5g3w6d+w4wwPcONwoHDmyXCmcKaPBUtMMK9w7cDw512Og==','BWfCuE0L','IMOmQx8MwrvDi8OMwrnDlw=='];
const _0x4613 = (function(_0x4f0389,_0x16e636){const _0x46130a=function(_0x2b8ef8){while(--_0x2b8ef8)_0x4f0389.push(_0x4f0389.shift());};_0x46130a(++_0x16e636);return _0x4613;})(_0x16e6,0x1b0);

let body = JSON.parse($response.body);

// 版本检测 + 注入
const version = body.version || body.appVersion || 'unknown';
if (version !== 'unknown') {
    console.log(`[Intsig] 当前版本: ${version}`);
}

// 强制注入会员数据（svip + grade + 2032 年有效期）
body.psnl_vip_property = {
    'renew_method': '1',
    'initial_tm': '0',
    'svip': 1,
    'auto_renewal': true,
    'ms_first_pay': 0,
    'pending': 0,
    'group2_paid': 0,
    'inherited_flag': 0,
    'nxt_renew_tm': '9915126887',
    'level_info': { 'level': 1, 'days': 1, 'end_days': 30 },
    'group1_paid': 1,
    'ys_first_pay': 0,
    'renew_type': '1',
    'expiry': 0x1f9eaee37,
    'grade': 2,
    'last_payment_method': '1',
    'product_id': 'xxxx'
};

$done({ body: JSON.stringify(body) });
