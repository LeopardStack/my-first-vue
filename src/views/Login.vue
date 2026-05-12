<template>
  <div class="login-page">
    <!-- 左侧品牌区 -->
    <div class="brand-panel">
      <canvas ref="bgCanvas" class="bg-canvas"></canvas>
      <div class="brand-content">
        <div class="brand-logo">
          <div class="logo-icon">
            <i class="el-icon-school"></i>
          </div>
          <div class="logo-text">
            <h1>教务管理系统</h1>
            <p>Education Management System</p>
          </div>
        </div>
        <div class="brand-slogan">
          <h2>智慧教育，高效管理</h2>
          <p>为学校提供一站式数字化教学管理解决方案</p>
        </div>
        <div class="brand-features">
          <div class="feature-item" v-for="f in features" :key="f.text">
            <i :class="f.icon"></i>
            <span>{{ f.text }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 右侧登录区 -->
    <div class="form-panel">
      <div class="form-wrap">
        <div class="form-header">
          <h2>欢迎登录</h2>
          <p>请使用您的账号和密码登录系统</p>
        </div>

        <el-form
          ref="loginForm"
          :model="form"
          :rules="rules"
          class="login-form"
          @keyup.enter.native="handleLogin"
        >
          <!-- 用户名 -->
          <el-form-item prop="username">
            <el-input
              v-model="form.username"
              placeholder="请输入用户名"
              prefix-icon="el-icon-user"
              size="large"
              clearable
            />
          </el-form-item>

          <!-- 密码 -->
          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              :type="showPwd ? 'text' : 'password'"
              placeholder="请输入密码"
              prefix-icon="el-icon-lock"
              size="large"
            >
              <i
                slot="suffix"
                :class="showPwd ? 'el-icon-view' : 'el-icon-hide'"
                class="pwd-eye"
                @click="showPwd = !showPwd"
              />
            </el-input>
          </el-form-item>

          <!-- 验证码 -->
          <el-form-item prop="captcha">
            <div class="captcha-row">
              <el-input
                v-model="form.captcha"
                placeholder="请输入验证码"
                prefix-icon="el-icon-picture-outline"
                size="large"
                class="captcha-input"
                maxlength="4"
              />
              <canvas
                ref="captchaCanvas"
                class="captcha-canvas"
                width="120"
                height="44"
                title="点击刷新"
                @click="generateCaptcha"
              />
            </div>
          </el-form-item>

          <!-- 记住我 + 忘记密码 -->
          <el-form-item class="extra-row">
            <el-checkbox v-model="form.remember">记住账号</el-checkbox>
            <span class="forget-pwd" @click="handleForget">忘记密码？</span>
          </el-form-item>

          <!-- 登录按钮 -->
          <el-form-item>
            <el-button
              type="primary"
              class="login-btn"
              :loading="loading"
              @click="handleLogin"
            >
              {{ loading ? '登录中...' : '立即登录' }}
            </el-button>
          </el-form-item>
        </el-form>

        <!-- 测试账号提示（开发环境用，上线前删掉） -->
        <div class="test-accounts">
          <p class="test-title"><i class="el-icon-info-circle"></i> 测试账号（开发模式）</p>
          <div class="account-list">
            <span
              v-for="a in testAccounts"
              :key="a.username"
              class="account-tag"
              @click="fillAccount(a)"
            >
              {{ a.label }}
            </span>
          </div>
        </div>

        <div class="form-footer">
          © 2026 教务管理系统 · 技术支持
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// ============================================================
// API 层 —— 后面只需要把这里换成真实 axios 请求即可
// ============================================================
// eslint-disable-next-line no-unused-vars
import {loginApi} from "@/api/auth";

// const mockLogin = ({ username, password }) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const users = {
//         admin:   { token: 'token-admin-xxx',   userInfo: { id: 1, name: '管理员',  role: 'admin',   avatar: '' } },
//         teacher: { token: 'token-teacher-xxx', userInfo: { id: 2, name: '张老师',  role: 'teacher', avatar: '' } },
//         student: { token: 'token-student-xxx', userInfo: { id: 3, name: '小明',    role: 'student', avatar: '' } }
//       }
//       if (users[username]) {
//         resolve(users[username])
//       } else {
//         reject(new Error('用户名或密码错误'))
//       }
//     }, 800) // 模拟网络延迟
//   })
// }
// ============================================================

export default {
  name: 'LoginPage',
  data() {
    // 验证码校验
    const validateCaptcha = (rule, value, callback) => {
      if (!value) return callback(new Error('请输入验证码'))
      if (value.toLowerCase() !== this.captchaCode.toLowerCase()) {
        this.generateCaptcha()
        return callback(new Error('验证码不正确，已刷新'))
      }
      callback()
    }

    return {
      loading: false,
      showPwd: false,
      captchaCode: '',

      form: {
        username: '',
        password: '',
        captcha: '',
        remember: false
      },

      rules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
          { min: 2, max: 20, message: '长度 2-20 个字符', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 3, message: '密码至少 3 个字符', trigger: 'blur' }
        ],
        captcha: [
          { validator: validateCaptcha, trigger: 'blur' }
        ]
      },

      features: [
        { icon: 'el-icon-check', text: '多角色权限管理' },
        { icon: 'el-icon-check', text: '课程 · 作业 · 成绩一体化' },
        { icon: 'el-icon-check', text: '实时数据统计分析' },
        { icon: 'el-icon-check', text: '安全稳定，数据加密' }
      ],

      testAccounts: [
        { label: '管理员', username: 'admin',   password: '123456' },
        { label: '教师',   username: 'teacher', password: '123456' },
        { label: '学生',   username: 'student', password: '123456' }
      ]
    }
  },

  mounted() {
    this.generateCaptcha()
    this.initBgCanvas()
    // 记住账号自动回填
    const saved = localStorage.getItem('savedUsername')
    if (saved) {
      this.form.username = saved
      this.form.remember = true
    }
  },

  methods: {
    // 登录主逻辑
    handleLogin() {
      this.$refs.loginForm.validate(async valid => {
        if (!valid) return
        this.loading = true
        try {
          // 1. 登录拿 token
          const { token } = await loginApi({
            username: this.form.username,
            password: this.form.password
          })
          this.$store.commit('SET_TOKEN', token)

          // 2. 拉用户信息
          const info = await this.$store.dispatch('fetchUserInfo')

          if (this.form.remember) localStorage.setItem('savedUsername', this.form.username)
          else                    localStorage.removeItem('savedUsername')

          this.$message.success(`欢迎回来，${info.nickname}！`)

          // 3. 根据第一个菜单跳转，或者按角色跳
          const roleMap = { admin: '/admin', teacher: '/teacher', student: '/student' }
          this.$router.push(roleMap[info.roles[0]] || '/403')

        } catch (err) {
          this.generateCaptcha()
          this.form.captcha = ''
        } finally {
          this.loading = false
        }
      })
    },

    // 一键填入测试账号
    fillAccount(account) {
      this.form.username = account.username
      this.form.password = account.password
      this.form.captcha = this.captchaCode
      this.$message.info(`已填入${account.label}账号`)
    },

    handleForget() {
      this.$message.info('请联系系统管理员重置密码')
    },

    // 生成图形验证码
    generateCaptcha() {
      const canvas = this.$refs.captchaCanvas
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      const w = canvas.width, h = canvas.height

      // 背景
      ctx.fillStyle = '#f0f4ff'
      ctx.fillRect(0, 0, w, h)

      // 随机噪点
      for (let i = 0; i < 40; i++) {
        ctx.beginPath()
        ctx.arc(Math.random() * w, Math.random() * h, 1, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${Math.random()*200},${Math.random()*200},${Math.random()*200},0.5)`
        ctx.fill()
      }

      // 干扰线
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        ctx.moveTo(Math.random() * w, Math.random() * h)
        ctx.lineTo(Math.random() * w, Math.random() * h)
        ctx.strokeStyle = `rgba(${Math.random()*180},${Math.random()*180},${Math.random()*180},0.5)`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // 生成4位随机码
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
      let code = ''
      for (let i = 0; i < 4; i++) {
        code += chars[Math.floor(Math.random() * chars.length)]
      }
      this.captchaCode = code

      // 绘制文字
      const colors = ['#1a56db', '#d32f2f', '#2e7d32', '#6a1b9a', '#e65100']
      code.split('').forEach((char, i) => {
        ctx.save()
        ctx.font = `bold ${22 + Math.random() * 6}px "Courier New"`
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)]
        ctx.translate(15 + i * 26, h / 2 + 8)
        ctx.rotate((Math.random() - 0.5) * 0.5)
        ctx.fillText(char, 0, 0)
        ctx.restore()
      })
    },

    // 左侧粒子背景
    initBgCanvas() {
      const canvas = this.$refs.bgCanvas
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight

      const dots = Array.from({ length: 60 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4
      }))

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        dots.forEach(d => {
          ctx.beginPath()
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(255,255,255,0.25)'
          ctx.fill()
          d.x += d.dx; d.y += d.dy
          if (d.x < 0 || d.x > canvas.width) d.dx *= -1
          if (d.y < 0 || d.y > canvas.height) d.dy *= -1
        })
        // 连线
        dots.forEach((a, i) => {
          dots.slice(i + 1).forEach(b => {
            const dist = Math.hypot(a.x - b.x, a.y - b.y)
            if (dist < 100) {
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.strokeStyle = `rgba(255,255,255,${0.12 * (1 - dist / 100)})`
              ctx.lineWidth = 0.5
              ctx.stroke()
            }
          })
        })
        requestAnimationFrame(draw)
      }
      draw()
    }
  }
}
</script>

<style scoped>
* { box-sizing: border-box; }

.login-page {
  display: flex;
  height: 100vh;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

/* ---- 左侧品牌区 ---- */
.brand-panel {
  width: 45%;
  background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6b 50%, #1565c0 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bg-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.brand-content {
  position: relative;
  z-index: 2;
  color: white;
  padding: 40px;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 48px;
}

.logo-icon {
  width: 56px;
  height: 56px;
  background: rgba(255,255,255,0.15);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  border: 1px solid rgba(255,255,255,0.2);
  backdrop-filter: blur(4px);
}

.logo-text h1 {
  font-size: 22px;
  font-weight: 700;
  margin: 0;
  letter-spacing: 1px;
}

.logo-text p {
  font-size: 12px;
  opacity: 0.6;
  margin: 4px 0 0;
  letter-spacing: 2px;
}

.brand-slogan {
  margin-bottom: 40px;
}

.brand-slogan h2 {
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 12px;
  line-height: 1.3;
}

.brand-slogan p {
  font-size: 15px;
  opacity: 0.7;
  margin: 0;
}

.brand-features {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  opacity: 0.85;
}

.feature-item i {
  width: 24px;
  height: 24px;
  background: rgba(255,255,255,0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #64b5f6;
  flex-shrink: 0;
}

/* ---- 右侧表单区 ---- */
.form-panel {
  flex: 1;
  background: #f5f7fb;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.form-wrap {
  width: 100%;
  max-width: 420px;
}

.form-header {
  margin-bottom: 32px;
}

.form-header h2 {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 8px;
}

.form-header p {
  color: #999;
  font-size: 14px;
  margin: 0;
}

.login-form {
  background: white;
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.08);
}

/* 让 input 高一点 */
.login-form >>> .el-input__inner {
  height: 46px;
  line-height: 46px;
  border-radius: 8px;
  border-color: #e8ecf4;
  background: #f8faff;
  font-size: 14px;
  transition: all 0.25s;
}

.login-form >>> .el-input__inner:focus {
  border-color: #409eff;
  background: white;
  box-shadow: 0 0 0 3px rgba(64,158,255,0.12);
}

.login-form >>> .el-form-item {
  margin-bottom: 20px;
}

/* 验证码行 */
.captcha-row {
  display: flex;
  gap: 12px;
  align-items: center;
}

.captcha-input {
  flex: 1;
}

.captcha-canvas {
  border-radius: 8px;
  cursor: pointer;
  border: 1px solid #e8ecf4;
  flex-shrink: 0;
  transition: opacity 0.2s;
}

.captcha-canvas:hover { opacity: 0.8; }

.pwd-eye {
  cursor: pointer;
  color: #bbb;
  padding-right: 4px;
  font-size: 16px;
}
.pwd-eye:hover { color: #409eff; }

/* 记住我行 */
.extra-row >>> .el-form-item__content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.forget-pwd {
  color: #409eff;
  font-size: 13px;
  cursor: pointer;
}
.forget-pwd:hover { text-decoration: underline; }

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 10px;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #1565c0, #409eff);
  border: none;
  box-shadow: 0 4px 16px rgba(64,158,255,0.35);
  transition: all 0.25s;
}

.login-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(64,158,255,0.45);
}

/* 测试账号 */
.test-accounts {
  margin-top: 20px;
  background: #f0f7ff;
  border: 1px dashed #b3d4ff;
  border-radius: 10px;
  padding: 14px 16px;
}

.test-title {
  font-size: 12px;
  color: #999;
  margin: 0 0 10px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.account-list {
  display: flex;
  gap: 8px;
}

.account-tag {
  padding: 4px 14px;
  background: white;
  border: 1px solid #409eff;
  border-radius: 20px;
  font-size: 12px;
  color: #409eff;
  cursor: pointer;
  transition: all 0.2s;
}

.account-tag:hover {
  background: #409eff;
  color: white;
}

.form-footer {
  text-align: center;
  color: #ccc;
  font-size: 12px;
  margin-top: 24px;
}
</style>