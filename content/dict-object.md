# 게임오브젝트를 다루는 함수 사전
> 게임오브젝트를 만들고, 찾고, 움직이고, 없애는 함수와 값.

`( )`가 있으면 함수, 없으면 값이다.

## Debug: 출력

### Debug.Log {\bDebug\.Log\b}
Console 창에 값을 출력한다. 코드가 실행되는지 확인할 때 쓴다.

- **넣는 값**: 출력할 글자, 숫자, 변수

```csharp
int hp = 70;
Debug.Log("체력: " + hp);   // 체력: 70
```

### Debug.LogWarning {\bDebug\.LogWarning\b}
Console에 노란 경고를 출력한다. 두 번째 값으로 게임오브젝트를 넣으면 경고를 눌렀을 때 그것을 표시한다.

### Debug.LogError {\bDebug\.LogError\b}
Console에 빨간 오류를 출력한다.

## 만들기와 없애기

### Instantiate {\bInstantiate\(}
프리팹이나 게임오브젝트를 복제해 장면에 만든다.

- **넣는 값**: 만들 게임오브젝트, 위치, 회전
- **돌려주는 값**: 만들어진 게임오브젝트
- **쓰는 곳**: 적, 총알, 아이템 생성

```csharp given GameObject:enemyPrefab
Vector3 position = new Vector3(0f, 6f, 0f);
GameObject enemy = Instantiate(enemyPrefab, position, Quaternion.identity);
```

### Destroy {\bDestroy\(}
게임오브젝트를 없앤다. 두 번째 값을 넣으면 그 시간(초) 뒤에 없앤다.

- **넣는 값**: 없앨 게임오브젝트, 기다릴 시간(생략 가능)

```csharp given GameObject:enemy
Destroy(enemy);         // 바로 없애기
Destroy(enemy, 2f);     // 2초 뒤에 없애기
Destroy(gameObject);    // 자기 자신 없애기
```

`Destroy(this)`는 게임오브젝트가 아니라 스크립트만 없앤다. 전부 없애려면 `gameObject`를 넣는다.

### AddComponent {\.AddComponent<}
실행 중에 컴포넌트를 붙인다.

- **비교**: 항상 필요하면 Inspector에서 미리 붙이는 것이 낫다.

```csharp
Rigidbody2D body = gameObject.AddComponent<Rigidbody2D>();
```

### DontDestroyOnLoad {\bDontDestroyOnLoad\(}
장면이 바뀌어도 게임오브젝트를 없애지 않는다.

### Get (풀) {\.Get\(\)}
`ObjectPool`에서 하나를 꺼낸다. 쉬는 것이 없으면 새로 만든다.

### Release {\.Release\(}
다 쓴 것을 `ObjectPool`에 돌려준다. 같은 것을 두 번 돌려주면 오류가 난다.

## 컴포넌트 찾기

### GetComponent {\bGetComponent<}
같은 게임오브젝트에 붙어 있는 컴포넌트를 가져온다.

- **`< >` 안**: 가져올 컴포넌트의 종류
- **돌려주는 값**: 찾은 컴포넌트. 없으면 비어 있다.
- **쓰는 곳**: `Start`에서 한 번 가져와 변수에 넣어 둔다.

```csharp
Rigidbody2D body = GetComponent<Rigidbody2D>();
```

### TryGetComponent {\.TryGetComponent\(}
컴포넌트가 있으면 참을 돌려주고 `out` 변수에 담는다. 있는지 모를 때 쓴다.

### GetComponentInParent {\bGetComponentInParent<}
자신과 부모에서 컴포넌트를 찾는다.

### GetComponentInChildren {\bGetComponentInChildren<}
이 게임오브젝트와 그 자식에서 컴포넌트 하나를 찾는다.

- **비교**: 부모 쪽에서 찾을 때는 `GetComponentInParent`를 쓴다.
- 꺼진 자식까지 찾으려면 소괄호에 `true`를 넣는다.

```csharp
SpriteRenderer picture = GetComponentInChildren<SpriteRenderer>();
```

### GetComponents {\bGetComponents<}
이 게임오브젝트에 붙은 같은 종류의 컴포넌트를 모두 찾는다. 결과는 배열이다.

```csharp
Collider2D[] colliders = GetComponents<Collider2D>();
Debug.Log(colliders.Length);
```

### GetComponentsInChildren {\bGetComponentsInChildren<}
이 게임오브젝트와 그 자식에 있는 컴포넌트를 모두 찾는다.

```csharp
foreach (SpriteRenderer picture in GetComponentsInChildren<SpriteRenderer>())
{
    picture.color = Color.red;
}
```

## 게임오브젝트 찾기

### GameObject.FindWithTag {\bGameObject\.FindWithTag\b}
장면에서 태그가 일치하는 게임오브젝트를 하나 찾는다.

- **넣는 값**: 태그 이름
- **돌려주는 값**: 찾은 게임오브젝트. 없으면 비어 있다.

```csharp
GameObject player = GameObject.FindWithTag("Player");
```

장면 전체에서 찾으므로 `Update`에서 매번 쓰지 않는다.

### GameObject.Find {\bGameObject\.Find\(}
이름으로 게임오브젝트를 찾는다. 꺼진 것은 찾지 못한다.

- **비교**: 느리고 이름을 바꾸면 깨진다. `[SerializeField]`로 연결하는 것이 가장 좋다.

```csharp
GameObject door = GameObject.Find("Door");
```

### FindFirstObjectByType {\b(Object\.)?FindFirstObjectByType<}
장면에서 그 스크립트가 붙은 게임오브젝트를 하나 찾는다.

- **비교**: 예전 예제의 `FindObjectOfType` 대신 쓴다. `Start`에서 한 번만 실행한다.

```csharp
Camera view = FindFirstObjectByType<Camera>();
```

### FindObjectsByType {\b(Object\.)?FindObjectsByType<}
장면에서 정한 종류를 모두 찾는다. 느리므로 `Update`에서 쓰지 않는다.

### FindObjectsInactive.Include {\bFindObjectsInactive\.Include\b}
꺼진 게임오브젝트도 함께 찾는다.

### FindObjectsSortMode.None {\bFindObjectsSortMode\.None\b}
찾은 결과를 정렬하지 않는다. 더 빠르다.

## 게임오브젝트의 정보

### gameObject {\bgameObject\b}
스크립트가 붙은 게임오브젝트 자신. `other.gameObject`처럼 앞에 다른 것이 있으면 그것이 붙은 게임오브젝트다.

대문자로 시작하는 `GameObject`는 자료형이고, 소문자로 시작하는 `gameObject`는 지금 이 게임오브젝트다.

```csharp
Debug.Log(gameObject.name);   // 자기 자신의 이름
Destroy(gameObject);          // 자기 자신 없애기
```

### name {\.name\b|\bname\b(?= \+)}
Hierarchy에 표시되는 게임오브젝트의 이름.

```csharp
Debug.Log(gameObject.name);
```

### tag {\.tag\b}
게임오브젝트의 태그 이름.

### CompareTag {\.CompareTag\(}
게임오브젝트의 태그가 같은지 확인한다.

- **넣는 값**: 비교할 태그 이름
- **돌려주는 값**: `true` 또는 `false`

```csharp given Collider2D:other
if (other.CompareTag("Player"))
{
    Debug.Log("플레이어와 닿음");
}
```

## 켜고 끄기

### SetActive {\.SetActive\(}
게임오브젝트를 켜거나 끈다. `true`는 켜기, `false`는 끄기다.

### activeSelf {\.activeSelf\b}
게임오브젝트가 켜져 있는지 알려 준다.

### enabled {\.enabled\b|(?<![.\w])enabled\b(?= =)}
컴포넌트 하나를 켜거나 끈다.

- **비교**: 게임오브젝트 전체는 `SetActive`로 끈다.

```csharp
GetComponent<Collider2D>().enabled = false;   // 충돌만 끄기
```

## Transform: 위치, 회전, 크기

### transform {\btransform\b}
스크립트가 붙은 게임오브젝트의 Transform. 위치, 회전, 크기를 읽거나 바꾼다.

```csharp
Debug.Log(transform.position);
transform.position = new Vector3(0f, 0f, 0f);
```

### position {\.position\b}
게임오브젝트의 현재 위치. `transform.position`은 `Vector3`, Rigidbody2D의 `position`은 `Vector2`다.

```csharp
transform.position = new Vector3(3f, 0f, 0f);
```

### localPosition {\.localPosition\b}
부모를 기준으로 한 위치.

### localScale {\.localScale\b}
부모를 기준으로 한 크기. 1이 원래 크기다.

### eulerAngles {\.eulerAngles\b}
게임오브젝트의 각도(0~360).

```csharp
float angle = transform.eulerAngles.z;
```

### transform.right {\btransform\.right\b}
게임오브젝트가 회전한 상태에서의 오른쪽 방향. 값을 넣으면 그쪽을 향해 돈다.

### transform.forward, up {\.(forward|up)\b(?<!Vector[23]\.\w+)}
게임오브젝트가 바라보는 앞쪽(z)과 위쪽(y) 방향.

```csharp
Vector3 top = transform.position + transform.up;
```

### Rotate {\.Rotate\(}
지금 각도에서 더 돌린다.

- **넣는 값**: x, y, z 각도. 2D는 z만 쓴다. 양수는 반시계 방향이다.

```csharp
transform.Rotate(0f, 0f, 90f * Time.deltaTime);   // Update에서 쓰면 1초에 90도
```

### Translate {\.Translate\(}
지금 위치에서 더 움직인다. 게임오브젝트가 돌아가 있으면 그 방향을 기준으로 간다.

- **비교**: `position +=`는 항상 화면 기준으로 움직인다.

```csharp
transform.Translate(Vector3.right * 2f * Time.deltaTime);
```

### LookAt {\.LookAt\(}
앞쪽(z)이 목표를 향하게 돌린다. **3D용**이다.

- **비교**: 2D는 `Mathf.Atan2`로 각도를 구한다.

```csharp given Transform:target
transform.LookAt(target);
```

### Vector3.MoveTowards {\bVector3\.MoveTowards\b}
현재 위치에서 목표 쪽으로 정한 거리만큼 다가간 위치를 계산한다.

- **넣는 값**: 현재 위치, 목표 위치, 이번에 이동할 거리
- **돌려주는 값**: 새 위치. 목표를 지나치지 않는다.

계산만 하므로 결과를 `transform.position`에 넣어야 실제로 움직인다.

```csharp given Transform:target
transform.position = Vector3.MoveTowards(
    transform.position, target.position, 2f * Time.deltaTime);
```

### localRotation {\blocalRotation\b}
부모를 기준으로 한 회전.

## Transform: 부모와 자식

### SetParent {\.SetParent\(}
이 게임오브젝트를 다른 것의 자식으로 만든다. `null`을 넣으면 밖으로 꺼낸다.

- **넣는 값**: 부모, 현재 위치를 유지할지. UI는 두 번째 값을 `false`로 한다.

```csharp given Transform:hand
transform.SetParent(hand);
transform.localPosition = Vector3.zero;   // 부모의 위치에 맞추기
```

### GetChild {\.GetChild\(}
몇 번째 자식인지로 찾는다. 첫 번째가 0이다.

```csharp
Transform first = transform.GetChild(0);
```

### childCount {\.childCount\b}
자식의 개수.

```csharp
for (int i = 0; i < transform.childCount; i++)
{
    Debug.Log(transform.GetChild(i).name);
}
```

### TransformPoint {\.TransformPoint\(}
이 게임오브젝트를 기준으로 한 위치를 월드 위치로 바꾼다. 회전과 크기도 반영한다.

```csharp
// 오른쪽으로 1만큼 떨어진 총구의 월드 위치
Vector3 muzzle = transform.TransformPoint(new Vector3(1f, 0f, 0f));
```

### InverseTransformPoint {\.InverseTransformPoint\(}
월드 위치를 이 게임오브젝트를 기준으로 한 위치로 바꾼다. `TransformPoint`의 반대다.

```csharp
// 결과의 x가 0보다 크면 이 게임오브젝트의 오른쪽에 있다
Vector3 local = transform.InverseTransformPoint(new Vector3(3f, 2f, 0f));
```

## 그림과 색

### sprite {\.sprite\b}
SpriteRenderer에 표시되는 그림.

### flipX {\.flipX\b}
그림을 좌우로 뒤집는다.

### color {\.color\b}
그림의 색. `SpriteRenderer`에서 쓴다.

```csharp given SpriteRenderer:spriteRenderer
spriteRenderer.color = Color.red;
```

### color.a {\bcolor\.a\b}
색의 투명도. 0은 보이지 않고 1은 완전히 보인다.

### Color.red {\bColor\.red\b}
빨간색. `Color.blue`, `Color.yellow`, `Color.white`도 있다.

```csharp given SpriteRenderer:spriteRenderer
Color dangerColor = Color.red;
spriteRenderer.color = dangerColor;
```

### Color.white, yellow, green 등 {\bColor\.(white|yellow|green|blue|gray|black)\b}
정해진 색. `white`, `yellow`, `green`, `blue`, `gray`, `black`이 있다. SpriteRenderer에서 흰색은 그림의 원래 색이다.

## Rigidbody2D: 물리로 움직이기

### linearVelocity {\.linearVelocity\b}
Rigidbody2D가 1초 동안 움직일 방향과 거리. Unity 6 이전에는 `velocity`였다.

### MovePosition {\.MovePosition\(}
Rigidbody2D를 지정한 위치로 움직인다. `FixedUpdate`에서 쓴다.

- **넣는 값**: 도착할 위치 (`Vector2`)
- 이동할 거리가 아니라 **위치**를 넣는다. 그래서 현재 위치에 이동량을 더한다.

```csharp given Rigidbody2D:body
Vector2 move = new Vector2(1f, 0f) * 5f * Time.fixedDeltaTime;
body.MovePosition(body.position + move);
```

### AddForce {\.AddForce\(}
게임오브젝트를 민다. 무거울수록 덜 움직인다.

- **넣는 값**: 방향과 세기, 미는 방식(`ForceMode2D`)
- **비교**: 속도를 정확히 정하려면 `linearVelocity`에 값을 넣는다.

```csharp given Rigidbody2D:body
body.AddForce(Vector2.up * 5f, ForceMode2D.Impulse);
```

### ForceMode2D.Impulse {\bForceMode2D\.(Impulse|Force)\b}
힘을 주는 방식. `Impulse`는 한 번에 강하게, `Force`는 계속 조금씩 민다.

- **쓰는 곳**: 점프와 폭발은 `Impulse`, 바람은 `FixedUpdate`에서 `Force`

```csharp given Rigidbody2D:body
body.AddForce(Vector2.right * 3f, ForceMode2D.Force);
```

### gravityScale {\.gravityScale\b}
중력의 세기. `0f`면 떨어지지 않고, `2f`면 두 배로 빨리 떨어진다.

```csharp given Rigidbody2D:body
body.gravityScale = 0f;
```

### bodyType {\.bodyType\b}
물리가 게임오브젝트를 다루는 방식을 바꾼다.

| 값 | 뜻 |
|---|---|
| `Dynamic` | 중력과 충돌의 영향을 받는다 |
| `Kinematic` | 코드로만 움직인다 |
| `Static` | 움직이지 않는다 |

```csharp given Rigidbody2D:body
body.bodyType = RigidbodyType2D.Kinematic;
```

### RigidbodyType2D {\bRigidbodyType2D\.(Dynamic|Kinematic|Static)\b}
`bodyType`에 넣는 값의 목록.

```csharp given Rigidbody2D:body
body.bodyType = RigidbodyType2D.Dynamic;
```

### GetContact(0).normal {\.GetContact\(\d+\)\.normal\b}
충돌한 첫 점에서 상대 표면이 바깥을 향하는 길이 1의 방향(법선)이다. 튕기는 방향을 구할 때 쓴다.

```csharp given Collision2D:collision
Vector2 normal = collision.GetContact(0).normal;   // 평평한 바닥이면 (0, 1)
```

### Physics2D.gravity {\bPhysics2D\.gravity\b}
2D 물리 전체에 적용되는 중력이다. 기본값은 `(0, -9.81)`이라 `y`가 음수다.

```csharp given Rigidbody2D:body
float fall = Physics2D.gravity.y * body.gravityScale;   // 이 게임오브젝트가 실제로 받는 가속도
```

## Physics2D: 주변 확인

### Physics2D.Raycast {\bPhysics2D\.Raycast\b}
보이지 않는 선을 쏘아 처음 닿은 게임오브젝트를 알려 준다.

- **넣는 값**: 시작 위치, 방향, 길이, 찾을 Layer
- **쓰는 곳**: 바닥 확인, 적의 시야

```csharp given LayerMask:groundLayer
RaycastHit2D hit = Physics2D.Raycast(transform.position, Vector2.down, 1f, groundLayer);
if (hit.collider != null)
{
    Debug.Log("바닥까지 " + hit.distance);
}
```

### Physics2D.BoxCast {\bPhysics2D\.BoxCast\b}
상자를 밀어 처음 닿은 게임오브젝트를 찾는다.

- **넣는 값**: 시작 위치, 상자 크기, 각도, 방향, 거리, 찾을 Layer
- **비교**: 선보다 넓어서 바닥 모서리에 서 있어도 잘 찾는다.

```csharp given LayerMask:groundLayer
RaycastHit2D hit = Physics2D.BoxCast(transform.position, new Vector2(0.9f, 0.1f), 0f, Vector2.down, 0.6f, groundLayer);
```

### Physics2D.OverlapCircle {\bPhysics2D\.OverlapCircle\b}
정한 위치의 원 안에 Collider가 있는지 찾는다. 위치, 반지름, Layer를 넣는다.

### Physics2D.OverlapCircleAll {\bPhysics2D\.OverlapCircleAll\b}
원 안에 있는 충돌 범위를 모두 찾는다. 결과는 배열이다.

- **쓰는 곳**: 폭발, 범위 공격
- **비교**: 하나만 필요하면 `OverlapCircle`을 쓴다.

```csharp given LayerMask:enemyLayer
foreach (Collider2D enemy in Physics2D.OverlapCircleAll(transform.position, 2f, enemyLayer))
{
    Destroy(enemy.gameObject);
}
```

### Physics2D.OverlapPoint {\bPhysics2D\.OverlapPoint\b}
정한 위치에 있는 Collider를 찾는다. 없으면 비어 있다.

### Physics2D.IgnoreCollision {\bPhysics2D\.IgnoreCollision\b}
두 충돌 범위가 서로 통과하게 한다.

- **비교**: 종류 전체를 통과시킬 때는 Project Settings > Physics 2D의 충돌 표를 쓴다.

```csharp given Collider2D:player Collider2D:bullet
Physics2D.IgnoreCollision(player, bullet);
```

### RaycastHit2D {\bRaycastHit2D\b}
`Raycast`의 결과. 닿은 게임오브젝트(`collider`), 거리(`distance`), 위치(`point`)가 들어 있다.

닿은 것이 없으면 `collider`가 `null`이다.

```csharp
RaycastHit2D hit = Physics2D.Raycast(transform.position, Vector2.right);
```

### collider, distance {\.(collider|distance)\b}
닿은 충돌 범위와 그곳까지의 거리.

```csharp given RaycastHit2D:hit
Debug.Log(hit.distance);
```

### LayerMask.NameToLayer {\bLayerMask\.NameToLayer\b}
레이어 이름을 번호로 바꾼다. 없는 이름이면 -1이다.

### LayerMask {\bLayerMask\b}
확인할 Layer를 고르는 자료형.

### Physics.Raycast {\bPhysics\.Raycast\b}
3D에서 선을 쏜다. 닿으면 `true`를 돌려주고, 정보는 `out` 변수에 넣는다.

```csharp
if (Physics.Raycast(transform.position, transform.forward, out RaycastHit hit, 10f))
{
    Debug.Log(hit.collider.name);
}
```

### SetLayerMask {\bSetLayerMask\b}
`ContactFilter2D`가 정한 레이어의 콜라이더만 찾게 한다.

### hit.normal {\bhit\.normal\b}
`Raycast`가 맞힌 표면이 바깥을 향하는 길이 1의 방향(법선)이다. 벽을 따라 움직이거나 튕길 때 쓴다.

```csharp given RaycastHit2D:hit
Vector2 wallNormal = hit.normal;   // 왼쪽을 보는 벽이면 (-1, 0)
```

## Tilemap: 타일맵

### WorldToCell {\.WorldToCell\(}
장면의 위치가 타일맵의 어느 칸인지 알려 준다.

- **넣는 값**: 위치 (`Vector3`)
- **돌려주는 값**: 칸 번호 (`Vector3Int`)

```csharp given UnityEngine.Tilemaps.Tilemap:ground
Vector3Int cell = ground.WorldToCell(transform.position);
```

### SetTile {\.SetTile\(}
타일맵의 한 칸에 타일을 놓는다. `null`을 넣으면 타일을 없앤다.

- **넣는 값**: 칸 번호, 놓을 타일

```csharp given UnityEngine.Tilemaps.Tilemap:ground
ground.SetTile(new Vector3Int(1, 0, 0), null);
```

## Camera: 카메라

### Camera.main {\bCamera\.main\b}
`MainCamera` 태그가 붙은 카메라. `Awake`에서 한 번 가져와 저장한다.

### ScreenToWorldPoint {\.ScreenToWorldPoint\(}
화면 위치(픽셀)를 게임 안의 위치로 바꾼다.

### WorldToScreenPoint {\.WorldToScreenPoint\(}
게임 안의 위치를 화면 위치(픽셀)로 바꾼다.

### Vector3.SmoothDamp {\bVector3\.SmoothDamp\b}
목표 위치로 부드럽게 다가가는 위치를 계산한다.

## Animator: 애니메이션

### Animator.StringToHash {\bAnimator\.StringToHash\b}
Animator의 항목 이름을 숫자로 바꾼다. 한 번 바꿔 두고 다시 쓴다.

### SetBool {\.SetBool\(}
Animator의 참/거짓 항목을 바꾼다. 달리는 중 같은 상태에 쓴다.

### SetTrigger {\.SetTrigger\(}
Animator에 한 번 일어난 일을 알린다. 공격, 점프에 쓴다.

### SetInteger, SetFloat {(?<!PlayerPrefs)\.Set(Integer|Float)\(}
Animator의 숫자 값을 바꾼다.

```csharp given Animator:animator float:speed
animator.SetInteger("Weapon", 2);
animator.SetFloat("Speed", speed);
```

### CrossFade {\.CrossFade\(}
정한 동작으로 부드럽게 바꾼다.

- **넣는 값**: 동작 이름, 섞는 시간(0~1, 동작 길이 기준)

```csharp given Animator:animator
animator.CrossFade("Attack", 0.1f);
```

### GetCurrentAnimatorStateInfo {\.GetCurrentAnimatorStateInfo\(}
지금 재생 중인 동작의 정보를 가져온다. 넣는 값은 층 번호이고 보통 0이다.

```csharp given Animator:animator
bool isAttacking = animator.GetCurrentAnimatorStateInfo(0).IsName("Attack");
```

### IsName {\.IsName\(}
지금 동작의 이름이 맞는지 확인한다.

```csharp given Animator:animator
Debug.Log(animator.GetCurrentAnimatorStateInfo(0).IsName("Idle"));
```

## AudioSource: 소리와 효과

### Play {(?<=\b(sound|music|effect))\.Play\(}
소리나 효과를 재생한다.

### PlayOneShot {\.PlayOneShot\(}
앞의 소리를 끊지 않고 효과음을 겹쳐 재생한다.

### Stop, Pause {\.(Stop|Pause|UnPause)\(}
소리나 효과를 멈춘다. `Stop`은 처음으로, `Pause`는 멈춘 자리에서 다시 시작한다.

```csharp given AudioSource:music
music.Pause();
music.UnPause();
music.Stop();
```

### isPlaying {\.isPlaying\b}
소리나 효과가 재생 중인지 여부.

```csharp given AudioSource:music
if (!music.isPlaying)
{
    music.Play();
}
```

### volume {\.volume\b}
소리 크기. 0부터 1까지다.

### pitch {\.pitch\b}
소리의 높이와 빠르기. `1f`가 원래 소리다.

- **쓰는 곳**: 같은 효과음을 조금씩 다르게 들리게 하기

```csharp given AudioSource:sound
sound.pitch = Random.Range(0.9f, 1.1f);
sound.Play();
```

### AudioListener.volume {\bAudioListener\.volume\b}
게임 전체의 소리 크기.

### Emit {\bEmit\b}
`ParticleSystem`의 조각을 정한 수만큼 바로 뿌린다.
