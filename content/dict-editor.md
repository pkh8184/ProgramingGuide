# 편집기 사전
> Inspector를 꾸미고 도구 창을 만들 때 쓰는 이름.

## 변수 앞에 붙이는 설정

### Header {\[Header\(}
Inspector의 항목 위에 제목을 단다.

### Range (설정) {(?<!\.)\bRange\((?=[^)]*\)\])}
Inspector에서 정한 범위의 막대로 값을 조절하게 한다.

### Min (설정) {(?<!\.)\bMin\(}
Inspector에서 넣을 수 있는 최솟값을 정한다.

### Tooltip {\[Tooltip\(}
Inspector에서 마우스를 올리면 설명을 보여 준다.

### TextArea {\bTextArea\b}
여러 줄을 입력할 수 있는 칸으로 바꾼다. 숫자는 최소, 최대 줄 수다.

### Space {\[Space\(}
Inspector 항목 사이에 간격을 띄운다.

### HideInInspector {\bHideInInspector\b}
`public` 변수를 Inspector에서 숨긴다.

### Serializable {\bSerializable\b}
이 클래스의 데이터를 저장하거나 Inspector에 표시할 수 있게 한다.

## 클래스와 함수 앞에 붙이는 설정

### RequireComponent {\bRequireComponent\b}
스크립트를 붙일 때 필요한 컴포넌트를 자동으로 함께 붙인다.

### ContextMenu {\bContextMenu\b}
Inspector의 컴포넌트 메뉴에 함수를 추가한다.

### CreateAssetMenu {\bCreateAssetMenu\b}
Project 창의 Create 메뉴에 데이터 에셋 만들기를 추가한다. `menuName`은 메뉴 이름이다.

### menuName {\bmenuName\b}
Create 메뉴에 표시할 이름.

### CustomEditor {\bCustomEditor\b}
어떤 클래스의 Inspector를 그릴지 정한다.

### CustomPropertyDrawer {\bCustomPropertyDrawer\b}
어떤 설정이나 자료형의 항목을 그릴지 정한다.

### DefaultExecutionOrder {\bDefaultExecutionOrder\b}
이 스크립트의 `Awake`, `Update` 등을 실행할 순서를 정한다. 숫자가 작을수록 먼저다. 기본은 0이다.

## Inspector 그리기

### Editor {\bEditor\b}
커스텀 Inspector의 기본 클래스.

### PropertyAttribute {\bPropertyAttribute\b}
`[ReadOnly]`처럼 직접 만드는 설정의 기본 클래스. 이름 끝의 `Attribute`는 쓸 때 생략한다.

### PropertyDrawer {\bPropertyDrawer\b}
항목 하나의 모양을 직접 그리는 기본 클래스.

### OnInspectorGUI {\bOnInspectorGUI\b}
Inspector를 그릴 때 실행된다.

### OnGUI {\bOnGUI\b}
편집기 창이나 항목을 그릴 때 실행된다.

### GetPropertyHeight {\bGetPropertyHeight\b}
항목이 차지할 높이를 정하거나 구한다.

### serializedObject {\bserializedObject\b}
Inspector에서 편집 중인 데이터. `Update`로 읽고 `ApplyModifiedProperties`로 적용한다.

### SerializedObject {\bSerializedObject\b}
편집용 데이터를 직접 만들 때 쓰는 자료형.

### SerializedProperty {\bSerializedProperty\b}
편집 중인 변수 하나.

### FindProperty {\.FindProperty\(}
편집할 변수를 이름으로 찾는다. 철자가 다르면 비어 있다.

### ApplyModifiedProperties {\.ApplyModifiedProperties\(}
바꾼 값을 적용한다. 되돌리기도 자동으로 된다.

### objectReferenceValue {\.objectReferenceValue\b}
변수에 연결된 게임오브젝트나 파일. 없으면 비어 있다.

### boolValue {\.boolValue\b}
참 또는 거짓 변수의 값.

### displayName {\.displayName\b}
Inspector에 표시되는 변수 이름.

### propertyType {\.propertyType\b}
변수의 종류.

### SerializedPropertyType.ObjectReference {\bSerializedPropertyType\.ObjectReference\b}
게임오브젝트나 파일을 연결하는 종류의 변수.

### GetIterator, NextVisible {\.(GetIterator|NextVisible)\(}
보이는 변수를 처음부터 하나씩 살펴본다.

### target (편집기) {\)target\b}
커스텀 Inspector에서 지금 선택한 대상.

## 입력칸과 버튼

### EditorGUILayout {\bEditorGUILayout\b}
편집기에 입력칸을 순서대로 놓는 기능 모음.

### EditorGUI {\bEditorGUI\b}
편집기에 입력칸을 정한 위치에 놓는 기능 모음.

### PropertyField {\.PropertyField\(}
변수의 종류에 맞는 입력칸을 표시한다.

### HelpBox {\.HelpBox\(}
안내나 경고 상자를 표시한다.

### MessageType.Warning {\bMessageType\.Warning\b}
경고 모양. `Info`는 안내, `Error`는 오류 모양이다.

### TextField {\.TextField\(}
글자 입력칸. 입력한 값을 돌려준다.

### FloatField {\.FloatField\(}
소수 입력칸. 입력한 값을 돌려준다.

### LabelField {\.LabelField\(}
고칠 수 없는 글자를 표시한다.

### DisabledScope {\.DisabledScope\(}
조건이 참이면 중괄호 안의 항목을 누를 수 없게 한다.

### GUILayout.Button {\bGUILayout\.Button\b}
편집기에 버튼을 표시한다. 누른 순간 참을 돌려준다.

### GUIContent {\bGUIContent\b}
항목에 표시할 이름과 설명을 담는 자료형.

## 창과 작업

### EditorWindow {\bEditorWindow\b}
직접 만드는 편집기 창의 기본 클래스.

### GetWindow {\bGetWindow<}
편집기 창을 연다.

### Repaint {\bRepaint\(}
편집기 창을 다시 그린다.

### OnSelectionChange {\bOnSelectionChange\b}
선택한 게임오브젝트가 바뀌면 실행된다.

### Selection.gameObjects {\bSelection\.gameObjects\b}
지금 선택한 게임오브젝트들.

### Undo.RecordObject {\bUndo\.RecordObjects?\b}
바꾸기 전 상태를 기록해 `Ctrl + Z`로 되돌릴 수 있게 한다. 게임오브젝트가 여러 개면 `RecordObjects`를 쓴다.

### Undo.RegisterCreatedObjectUndo {\bUndo\.RegisterCreatedObjectUndo\b}
새로 만든 게임오브젝트를 `Ctrl + Z`로 없앨 수 있게 한다.

### PrefabUtility.InstantiatePrefab {\bPrefabUtility\.InstantiatePrefab\b}
편집기에서 프리팹과의 연결을 유지한 채 게임오브젝트를 만든다.

### GetType, Assembly, GetName {\.(GetType|Assembly|GetName|Name)\b}
이 스크립트가 어느 묶음에서 왔는지 확인한다. 직접 만든 스크립트는 보통 `Assembly-CSharp`에 들어 있다.

## 보조선

### OnDrawGizmosSelected {\bOnDrawGizmosSelected\b}
게임오브젝트를 선택했을 때 Scene 창에 보조선을 그린다.

### Gizmos.color {\bGizmos\.color\b}
보조선의 색을 정한다.

### Gizmos.DrawWireSphere {\bGizmos\.DrawWireSphere\b}
위치와 반지름을 넣어 둥근 보조선을 그린다.

## 이름 바꾸기

### FormerlySerializedAs {\bFormerlySerializedAs\b}
변수의 이전 이름을 적어 Inspector에 넣은 값을 유지한다.
