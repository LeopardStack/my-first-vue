<template>
  <el-result icon="warning" title="403" subTitle="您没有权限访问此页面">
    <template slot="extra">
      <el-button type="primary" @click="$router.push('/login')">返回登录</el-button>
    </template>
  </el-result>
</template>
<script>
export default { name: 'Forbidden' }
</script>