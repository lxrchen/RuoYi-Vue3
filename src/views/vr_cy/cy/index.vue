<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="草药名" prop="cyCnName">
        <el-input
          v-model="queryParams.cyCnName"
          placeholder="请输入草药名"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="拉丁学名" prop="cyLdName">
        <el-input
          v-model="queryParams.cyLdName"
          placeholder="请输入拉丁学名"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="界" prop="cyJie">
        <el-input
          v-model="queryParams.cyJie"
          placeholder="请输入界"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="门" prop="cyMen">
        <el-input
          v-model="queryParams.cyMen"
          placeholder="请输入门"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="纲" prop="cyGang">
        <el-input
          v-model="queryParams.cyGang"
          placeholder="请输入纲"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="目" prop="cyMu">
        <el-input
          v-model="queryParams.cyMu"
          placeholder="请输入目"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="科" prop="cyKe">
        <el-input
          v-model="queryParams.cyKe"
          placeholder="请输入科"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="属" prop="cyShu">
        <el-input
          v-model="queryParams.cyShu"
          placeholder="请输入属"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="种" prop="cyZhong">
        <el-input
          v-model="queryParams.cyZhong"
          placeholder="请输入种"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="书籍ID" prop="cyBookId">
        <el-input
          v-model="queryParams.cyBookId"
          placeholder="请输入书籍ID"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="Plus"
          @click="handleAdd"
          v-hasPermi="['vr_cy:cy:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['vr_cy:cy:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['vr_cy:cy:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['vr_cy:cy:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="cyList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="草药ID" align="center" prop="cyId" />
      <el-table-column label="草药名" align="center" prop="cyCnName" />
      <el-table-column label="拉丁学名" align="center" prop="cyLdName" />
      <el-table-column label="界" align="center" prop="cyJie" />
      <el-table-column label="门" align="center" prop="cyMen" />
      <el-table-column label="纲" align="center" prop="cyGang" />
      <el-table-column label="目" align="center" prop="cyMu" />
      <el-table-column label="科" align="center" prop="cyKe" />
      <el-table-column label="属" align="center" prop="cyShu" />
      <el-table-column label="种" align="center" prop="cyZhong" />
      <el-table-column label="草药图片" align="center" prop="cyImg" width="100">
        <template #default="scope">
          <image-preview :src="scope.row.cyImg" :width="50" :height="50"/>
        </template>
      </el-table-column>
      <el-table-column label="书籍ID" align="center" prop="cyBookId" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['vr_cy:cy:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['vr_cy:cy:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改草药记录对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="cyRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="草药名" prop="cyCnName">
          <el-input v-model="form.cyCnName" placeholder="请输入草药名" />
        </el-form-item>
        <el-form-item label="拉丁学名" prop="cyLdName">
          <el-input v-model="form.cyLdName" placeholder="请输入拉丁学名" />
        </el-form-item>
        <el-form-item label="界" prop="cyJie">
          <el-input v-model="form.cyJie" placeholder="请输入界" />
        </el-form-item>
        <el-form-item label="门" prop="cyMen">
          <el-input v-model="form.cyMen" placeholder="请输入门" />
        </el-form-item>
        <el-form-item label="纲" prop="cyGang">
          <el-input v-model="form.cyGang" placeholder="请输入纲" />
        </el-form-item>
        <el-form-item label="目" prop="cyMu">
          <el-input v-model="form.cyMu" placeholder="请输入目" />
        </el-form-item>
        <el-form-item label="科" prop="cyKe">
          <el-input v-model="form.cyKe" placeholder="请输入科" />
        </el-form-item>
        <el-form-item label="属" prop="cyShu">
          <el-input v-model="form.cyShu" placeholder="请输入属" />
        </el-form-item>
        <el-form-item label="种" prop="cyZhong">
          <el-input v-model="form.cyZhong" placeholder="请输入种" />
        </el-form-item>
        <el-form-item label="分布地区" prop="cyDistribution">
          <el-input v-model="form.cyDistribution" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="栖息环境" prop="cyHabitat">
          <el-input v-model="form.cyHabitat" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="草药图片" prop="cyImg">
          <image-upload v-model="form.cyImg"/>
        </el-form-item>
        <el-form-item label="详细介绍" prop="cyXqjs">
          <el-input v-model="form.cyXqjs" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="书籍ID" prop="cyBookId">
          <el-input v-model="form.cyBookId" placeholder="请输入书籍ID" />
        </el-form-item>
        <el-divider content-position="center">教学资料信息</el-divider>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" icon="Plus" @click="handleAddVrBook">添加</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="danger" icon="Delete" @click="handleDeleteVrBook">删除</el-button>
          </el-col>
        </el-row>
        <el-table :data="vrBookList" :row-class-name="rowVrBookIndex" @selection-change="handleVrBookSelectionChange" ref="vrBook">
          <el-table-column type="selection" width="50" align="center" />
          <el-table-column label="序号" align="center" prop="index" width="50"/>
          <el-table-column label="书籍名称" prop="bookName" width="150">
            <template #default="scope">
              <el-input v-model="scope.row.bookName" placeholder="请输入书籍名称" />
            </template>
          </el-table-column>
          <el-table-column label="书籍详情" prop="bookXq" width="150">
            <template #default="scope">
              <el-input v-model="scope.row.bookXq" placeholder="请输入书籍详情" />
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="Cy">
import { listCy, getCy, delCy, addCy, updateCy } from "@/api/vr_cy/cy"

const { proxy } = getCurrentInstance()

const cyList = ref([])
const vrBookList = ref([])
const open = ref(false)
const loading = ref(true)
const showSearch = ref(true)
const ids = ref([])
const checkedVrBook = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)
const title = ref("")

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    cyCnName: null,
    cyLdName: null,
    cyJie: null,
    cyMen: null,
    cyGang: null,
    cyMu: null,
    cyKe: null,
    cyShu: null,
    cyZhong: null,
    cyImg: null,
    cyBookId: null
  },
  rules: {
    cyBookId: [
      { required: true, message: "书籍ID不能为空", trigger: "blur" }
    ]
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询草药记录列表 */
function getList() {
  loading.value = true
  listCy(queryParams.value).then(response => {
    cyList.value = response.rows
    total.value = response.total
    loading.value = false
  })
}

// 取消按钮
function cancel() {
  open.value = false
  reset()
}

// 表单重置
function reset() {
  form.value = {
    cyId: null,
    cyCnName: null,
    cyCnName2: null,
    cyLdName: null,
    cyJie: null,
    cyMen: null,
    cyGang: null,
    cyMu: null,
    cyKe: null,
    cyShu: null,
    cyZhong: null,
    cyDistribution: null,
    cyHabitat: null,
    cyImg: null,
    cyXqjs: null,
    cyBookId: null
  }
  vrBookList.value = []
  proxy.resetForm("cyRef")
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef")
  handleQuery()
}

// 多选框选中数据
function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.cyId)
  single.value = selection.length != 1
  multiple.value = !selection.length
}

/** 新增按钮操作 */
function handleAdd() {
  reset()
  open.value = true
  title.value = "添加草药记录"
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const _cyId = row.cyId || ids.value
  getCy(_cyId).then(response => {
    form.value = response.data
    vrBookList.value = response.data.vrBookList
    open.value = true
    title.value = "修改草药记录"
  })
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["cyRef"].validate(valid => {
    if (valid) {
      form.value.vrBookList = vrBookList.value
      if (form.value.cyId != null) {
        updateCy(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功")
          open.value = false
          getList()
        })
      } else {
        addCy(form.value).then(response => {
          proxy.$modal.msgSuccess("新增成功")
          open.value = false
          getList()
        })
      }
    }
  })
}

/** 删除按钮操作 */
function handleDelete(row) {
  const _cyIds = row.cyId || ids.value
  proxy.$modal.confirm('是否确认删除草药记录编号为"' + _cyIds + '"的数据项？').then(function() {
    return delCy(_cyIds)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess("删除成功")
  }).catch(() => {})
}

/** 教学资料序号 */
function rowVrBookIndex({ row, rowIndex }) {
  row.index = rowIndex + 1
}

/** 教学资料添加按钮操作 */
function handleAddVrBook() {
  let obj = {}
  obj.bookName = ""
  obj.bookXq = ""
  obj.bookImg = ""
  vrBookList.value.push(obj)
}

/** 教学资料删除按钮操作 */
function handleDeleteVrBook() {
  if (checkedVrBook.value.length == 0) {
    proxy.$modal.msgError("请先选择要删除的教学资料数据")
  } else {
    const vrBooks = vrBookList.value
    const checkedVrBooks = checkedVrBook.value
    vrBookList.value = vrBooks.filter(function(item) {
      return checkedVrBooks.indexOf(item.index) == -1
    })
  }
}

/** 复选框选中数据 */
function handleVrBookSelectionChange(selection) {
  checkedVrBook.value = selection.map(item => item.index)
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('vr_cy/cy/export', {
    ...queryParams.value
  }, `cy_${new Date().getTime()}.xlsx`)
}

getList()
</script>
