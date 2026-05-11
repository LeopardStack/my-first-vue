<template>
  <div>
    <el-row :gutter="16" style="margin-bottom:20px">
      <el-col :span="6" v-for="c in cards" :key="c.title">
        <div class="stat-card" :style="{ borderTop: `3px solid ${c.color}` }">
          <div>
            <div class="num" :style="{ color: c.color }">{{ c.value }}</div>
            <div class="label">{{ c.title }}</div>
          </div>
          <i :class="c.icon" :style="{ color: c.color, fontSize:'36px', opacity:0.25 }"></i>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="16">
      <el-col :span="14">
        <el-card shadow="never">
          <div slot="header"><b>我的课程</b></div>
          <el-table :data="courses" size="small">
            <el-table-column prop="name" label="课程名" />
            <el-table-column prop="teacher" label="教师" width="90" />
            <el-table-column prop="time" label="时间" />
            <el-table-column prop="score" label="当前成绩" width="90">
              <template slot-scope="s">
                <span :style="{ color: s.row.score >= 90 ? '#67c23a' : s.row.score >= 60 ? '#409eff' : '#f56c6c', fontWeight:'bold' }">
                  {{ s.row.score ?? '暂无' }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :span="10">
        <el-card shadow="never">
          <div slot="header"><b>待完成作业</b></div>
          <div v-for="h in homework" :key="h.id" class="hw-item">
            <div>
              <div class="hw-name">{{ h.name }}</div>
              <div class="hw-sub">{{ h.course }}</div>
            </div>
            <div style="text-align:right">
              <div :style="{ color: h.urgent ? '#f56c6c' : '#e6a23c', fontSize:'12px' }">
                {{ h.urgent ? '⚠️ 即将截止' : '截止 ' + h.deadline }}
              </div>
              <el-button size="mini" type="primary" style="margin-top:4px">去完成</el-button>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'StudentDashboard',
  data() {
    return {
      cards: [
        { title: '本学期课程', value: 6, icon: 'el-icon-reading', color: '#409eff' },
        { title: '待完成作业', value: 3, icon: 'el-icon-edit-outline', color: '#e6a23c' },
        { title: '平均成绩', value: '87.5', icon: 'el-icon-s-data', color: '#67c23a' },
        { title: '出勤率', value: '96%', icon: 'el-icon-check', color: '#9b59b6' }
      ],
      courses: [
        { name: 'Vue前端开发', teacher: '张老师', time: '周一 3-4节', score: 92 },
        { name: 'Java程序设计', teacher: '李老师', time: '周三 1-2节', score: 85 },
        { name: '数据库原理', teacher: '王老师', time: '周五 5-6节', score: 78 },
        { name: '高等数学', teacher: '赵老师', time: '周二 1-2节', score: null },
        { name: '英语', teacher: '陈老师', time: '周四 3-4节', score: 90 }
      ],
      homework: [
        { id: 1, name: 'Vue组件练习', course: 'Vue前端开发', deadline: '05-08', urgent: true },
        { id: 2, name: 'SQL综合实验', course: '数据库原理', deadline: '05-12', urgent: false },
        { id: 3, name: 'Java异常处理', course: 'Java程序设计', deadline: '05-15', urgent: false }
      ]
    }
  }
}
</script>

<style scoped>
.stat-card {
  background: white; border-radius: 6px; padding: 20px;
  display: flex; justify-content: space-between; align-items: center;
  box-shadow: 0 1px 4px rgba(0,0,0,.06);
}
.num { font-size: 30px; font-weight: b